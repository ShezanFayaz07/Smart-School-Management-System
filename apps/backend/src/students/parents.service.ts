import {
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcryptjs';
import { Repository } from 'typeorm';
import { JwtPayload } from '../auth/interfaces/jwt-payload.interface';
import { resolveSchoolId } from '../common/school-scope';
import { Guardian } from '../database/entities/guardian.entity';
import { RoleName, Role } from '../database/entities/role.entity';
import { StudentGuardian } from '../database/entities/student-guardian.entity';
import { User, UserStatus } from '../database/entities/user.entity';
import { UserRole } from '../database/entities/user-role.entity';
import { CreateParentDto } from './dto/create-parent.dto';
import { ListParentsDto } from './dto/list-parents.dto';
import { MyChildDto } from './dto/student.dto';
import { PaginatedParentsDto, ParentDto } from './dto/parent.dto';
import { toMyChildDto } from './student.mapper';

const BCRYPT_ROUNDS = 10;

@Injectable()
export class ParentsService {
  constructor(
    @InjectRepository(Guardian)
    private readonly guardians: Repository<Guardian>,
    @InjectRepository(User)
    private readonly users: Repository<User>,
    @InjectRepository(Role)
    private readonly roles: Repository<Role>,
    @InjectRepository(UserRole)
    private readonly userRoles: Repository<UserRole>,
    @InjectRepository(StudentGuardian)
    private readonly links: Repository<StudentGuardian>,
  ) {}

  async create(user: JwtPayload, dto: CreateParentDto): Promise<ParentDto> {
    const schoolId = resolveSchoolId(user, dto.schoolId);
    if (!schoolId) {
      throw new ForbiddenException('Choose a school before creating a parent');
    }

    const existing = await this.users.findOne({ where: { email: dto.email } });
    if (existing) {
      throw new ConflictException('A user with this email already exists');
    }

    const parentRole = await this.roles.findOne({
      where: { schoolId, name: RoleName.PARENT },
    });
    if (!parentRole) {
      throw new NotFoundException('Parent role not found for this school');
    }

    const parentUser = await this.users.save(
      this.users.create({
        schoolId,
        email: dto.email,
        fullName: dto.fullName,
        phone: dto.phone ?? null,
        passwordHash: await bcrypt.hash(dto.password, BCRYPT_ROUNDS),
        status: UserStatus.ACTIVE,
        mustChangePassword: true,
      }),
    );
    await this.userRoles.save(
      this.userRoles.create({ userId: parentUser.id, roleId: parentRole.id }),
    );

    const guardian = await this.guardians.save(
      this.guardians.create({
        schoolId,
        userId: parentUser.id,
        fullName: dto.fullName,
        relation: dto.relation ?? 'Parent',
        phone: dto.phone ?? null,
        email: dto.email,
      }),
    );

    return this.toDto(guardian, parentUser, []);
  }

  async findAll(
    user: JwtPayload,
    query: ListParentsDto,
  ): Promise<PaginatedParentsDto> {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;
    const schoolId = resolveSchoolId(user);

    const queryBuilder = this.guardians
      .createQueryBuilder('guardian')
      .innerJoinAndSelect('guardian.user', 'user')
      .where('guardian.user_id IS NOT NULL');

    if (schoolId) {
      queryBuilder.andWhere('guardian.schoolId = :schoolId', { schoolId });
    }
    if (query.search) {
      queryBuilder.andWhere(
        '(guardian.fullName ILIKE :search OR user.email ILIKE :search)',
        { search: `%${query.search}%` },
      );
    }

    const [items, total] = await queryBuilder
      .orderBy('guardian.createdAt', 'DESC')
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount();

    return {
      items: items.map((guardian) =>
        this.toDto(guardian, guardian.user as User, []),
      ),
      total,
      page,
      limit,
    };
  }

  async findOne(user: JwtPayload, id: string): Promise<ParentDto> {
    const guardian = await this.guardians.findOne({
      where: { id },
      relations: { user: true },
    });

    if (!guardian || !guardian.user) {
      throw new NotFoundException('Parent not found');
    }

    const schoolId = resolveSchoolId(user);
    if (schoolId && guardian.schoolId !== schoolId) {
      throw new ForbiddenException('This parent belongs to another school');
    }

    const links = await this.links.find({
      where: { guardianId: id },
      relations: { student: true },
    });

    return this.toDto(
      guardian,
      guardian.user,
      links.map((link) => toMyChildDto(link.student)),
    );
  }

  private toDto(
    guardian: Guardian,
    user: User,
    children: MyChildDto[],
  ): ParentDto {
    return {
      id: guardian.id,
      userId: user.id,
      email: user.email,
      fullName: user.fullName,
      schoolId: guardian.schoolId,
      roles: [RoleName.PARENT],
      children,
    };
  }
}
