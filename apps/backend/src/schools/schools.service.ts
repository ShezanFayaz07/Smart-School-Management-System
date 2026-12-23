import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcryptjs';
import { Repository } from 'typeorm';
import { Role, RoleName } from '../database/entities/role.entity';
import { School } from '../database/entities/school.entity';
import { User, UserStatus } from '../database/entities/user.entity';
import { UserRole } from '../database/entities/user-role.entity';
import { CreateSchoolAdminDto } from './dto/create-school-admin.dto';
import { CreateSchoolDto } from './dto/create-school.dto';
import { ListSchoolsDto } from './dto/list-schools.dto';
import { PaginatedSchoolsDto, SchoolDto } from './dto/school.dto';
import { SchoolAdminDto } from './dto/school-admin.dto';
import { SchoolStatusDto } from './dto/school-status.dto';
import { UpdateSchoolDto } from './dto/update-school.dto';

const BCRYPT_ROUNDS = 10;
const SCHOOL_ROLES = [
  RoleName.SCHOOL_ADMIN,
  RoleName.PRINCIPAL,
  RoleName.HOD,
  RoleName.TEACHER,
  RoleName.PARENT,
  RoleName.STUDENT,
];

@Injectable()
export class SchoolsService {
  constructor(
    @InjectRepository(School)
    private readonly schools: Repository<School>,
    @InjectRepository(Role)
    private readonly roles: Repository<Role>,
    @InjectRepository(User)
    private readonly users: Repository<User>,
    @InjectRepository(UserRole)
    private readonly userRoles: Repository<UserRole>,
  ) {}

  async create(dto: CreateSchoolDto): Promise<SchoolDto> {
    const school = this.schools.create({
      code: dto.code,
      name: dto.name,
      email: dto.email ?? null,
      phone: dto.phone ?? null,
      address: dto.address ?? null,
    });

    try {
      await this.schools.save(school);
    } catch (error) {
      if (this.isDuplicateError(error)) {
        throw new ConflictException('A school with this code already exists');
      }
      throw error;
    }

    await this.roles.save(
      SCHOOL_ROLES.map((name) => this.roles.create({ schoolId: school.id, name })),
    );

    return this.toDto(school);
  }

  async findAll(query: ListSchoolsDto): Promise<PaginatedSchoolsDto> {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;

    const queryBuilder = this.schools.createQueryBuilder('school');

    if (query.search) {
      queryBuilder.andWhere(
        '(school.name ILIKE :search OR school.code ILIKE :search)',
        { search: `%${query.search}%` },
      );
    }
    if (query.status) {
      queryBuilder.andWhere('school.status = :status', { status: query.status });
    }

    const [items, total] = await queryBuilder
      .orderBy('school.createdAt', 'DESC')
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount();

    return { items: items.map((school) => this.toDto(school)), total, page, limit };
  }

  async findOne(id: string): Promise<SchoolDto> {
    return this.toDto(await this.getSchool(id));
  }

  async update(id: string, dto: UpdateSchoolDto): Promise<SchoolDto> {
    const school = await this.getSchool(id);

    if (dto.name !== undefined) school.name = dto.name;
    if (dto.email !== undefined) school.email = dto.email;
    if (dto.phone !== undefined) school.phone = dto.phone;
    if (dto.address !== undefined) school.address = dto.address;

    await this.schools.save(school);
    return this.toDto(school);
  }

  async changeStatus(id: string, dto: SchoolStatusDto): Promise<SchoolDto> {
    const school = await this.getSchool(id);
    school.status = dto.status;
    await this.schools.save(school);
    return this.toDto(school);
  }

  async createAdmin(
    schoolId: string,
    dto: CreateSchoolAdminDto,
  ): Promise<SchoolAdminDto> {
    await this.getSchool(schoolId);

    const existing = await this.users.findOne({ where: { email: dto.email } });
    if (existing) {
      throw new ConflictException('A user with this email already exists');
    }

    const user = this.users.create({
      schoolId,
      email: dto.email,
      fullName: dto.fullName,
      phone: dto.phone ?? null,
      passwordHash: await bcrypt.hash(dto.password, BCRYPT_ROUNDS),
      status: UserStatus.ACTIVE,
      mustChangePassword: true,
    });
    await this.users.save(user);

    const role = await this.roles.findOne({
      where: { schoolId, name: RoleName.SCHOOL_ADMIN },
    });
    if (!role) {
      throw new NotFoundException('School admin role not found for this school');
    }

    await this.userRoles.save(
      this.userRoles.create({ userId: user.id, roleId: role.id }),
    );

    return {
      id: user.id,
      email: user.email,
      fullName: user.fullName,
      schoolId: user.schoolId as string,
      roles: [RoleName.SCHOOL_ADMIN],
      mustChangePassword: user.mustChangePassword,
    };
  }

  private async getSchool(id: string): Promise<School> {
    const school = await this.schools.findOne({ where: { id } });
    if (!school) {
      throw new NotFoundException('School not found');
    }
    return school;
  }

  private isDuplicateError(error: unknown): boolean {
    return (
      typeof error === 'object' &&
      error !== null &&
      'code' in error &&
      error.code === '23505'
    );
  }

  private toDto(school: School): SchoolDto {
    return {
      id: school.id,
      code: school.code,
      name: school.name,
      email: school.email,
      phone: school.phone,
      address: school.address,
      status: school.status,
      createdAt: school.createdAt,
      updatedAt: school.updatedAt,
    };
  }
}
