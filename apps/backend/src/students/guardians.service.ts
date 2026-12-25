import {
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtPayload } from '../auth/interfaces/jwt-payload.interface';
import { resolveSchoolId } from '../common/school-scope';
import { Guardian } from '../database/entities/guardian.entity';
import { Student } from '../database/entities/student.entity';
import { User } from '../database/entities/user.entity';
import { CreateGuardianDto } from './dto/create-guardian.dto';
import {
  GuardianDto,
  PaginatedGuardiansDto,
} from './dto/guardian.dto';
import { ListGuardiansDto } from './dto/list-guardians.dto';
import { UpdateGuardianDto } from './dto/update-guardian.dto';
import { toGuardianDto } from './guardian.mapper';

@Injectable()
export class GuardiansService {
  constructor(
    @InjectRepository(Guardian)
    private readonly guardians: Repository<Guardian>,
    @InjectRepository(Student)
    private readonly students: Repository<Student>,
    @InjectRepository(User)
    private readonly users: Repository<User>,
  ) {}

  async create(user: JwtPayload, dto: CreateGuardianDto): Promise<GuardianDto> {
    const schoolId = resolveSchoolId(user);
    if (!schoolId) {
      throw new ForbiddenException('Choose a school before creating a guardian');
    }

    if (dto.userId) {
      const loginUser = await this.users.findOne({ where: { id: dto.userId } });
      if (!loginUser || loginUser.schoolId !== schoolId) {
        throw new NotFoundException('Login user not found in this school');
      }

      const existing = await this.guardians.findOne({
        where: { schoolId, userId: dto.userId },
      });
      if (existing) {
        throw new ConflictException('This login user already has a guardian profile');
      }
    }

    const guardian = this.guardians.create({
      schoolId,
      userId: dto.userId ?? null,
      fullName: dto.fullName,
      relation: dto.relation,
      phone: dto.phone ?? null,
      email: dto.email ?? null,
      address: dto.address ?? null,
    });

    await this.guardians.save(guardian);
    return toGuardianDto(guardian);
  }

  async findAll(
    user: JwtPayload,
    query: ListGuardiansDto,
  ): Promise<PaginatedGuardiansDto> {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;
    const schoolId = resolveSchoolId(user);

    const queryBuilder = this.guardians.createQueryBuilder('guardian');
    if (schoolId) {
      queryBuilder.andWhere('guardian.schoolId = :schoolId', { schoolId });
    }
    if (query.studentId) {
      const student = await this.students.findOne({
        where: { id: query.studentId },
      });
      if (!student || (schoolId && student.schoolId !== schoolId)) {
        throw new NotFoundException('Student not found in this school');
      }

      queryBuilder
        .innerJoin('student_guardians', 'link', 'link.guardian_id = guardian.id')
        .andWhere('link.student_id = :studentId', { studentId: query.studentId });
    }

    const [items, total] = await queryBuilder
      .orderBy('guardian.createdAt', 'DESC')
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount();

    return { items: items.map(toGuardianDto), total, page, limit };
  }

  async findOne(user: JwtPayload, id: string): Promise<GuardianDto> {
    return toGuardianDto(await this.getGuardian(user, id));
  }

  async update(
    user: JwtPayload,
    id: string,
    dto: UpdateGuardianDto,
  ): Promise<GuardianDto> {
    const guardian = await this.getGuardian(user, id);

    if (dto.fullName !== undefined) guardian.fullName = dto.fullName;
    if (dto.relation !== undefined) guardian.relation = dto.relation;
    if (dto.phone !== undefined) guardian.phone = dto.phone;
    if (dto.email !== undefined) guardian.email = dto.email;
    if (dto.address !== undefined) guardian.address = dto.address;

    await this.guardians.save(guardian);
    return toGuardianDto(guardian);
  }

  private async getGuardian(user: JwtPayload, id: string): Promise<Guardian> {
    const guardian = await this.guardians.findOne({ where: { id } });

    if (!guardian) {
      throw new NotFoundException('Guardian not found');
    }

    const schoolId = resolveSchoolId(user);
    if (schoolId && guardian.schoolId !== schoolId) {
      throw new ForbiddenException('This guardian belongs to another school');
    }

    return guardian;
  }
}
