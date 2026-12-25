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
import { RoleName } from '../database/entities/role.entity';
import { StudentStatusHistory } from '../database/entities/student-status-history.entity';
import { StudentGuardian } from '../database/entities/student-guardian.entity';
import {
  Student,
  StudentStatus,
} from '../database/entities/student.entity';
import { AadhaarService } from './aadhaar.service';
import { CreateStudentDto } from './dto/create-student.dto';
import { LinkGuardianDto } from './dto/link-guardian.dto';
import { ListStudentsDto } from './dto/list-students.dto';
import {
  MyChildDto,
  PaginatedStudentsDto,
  StudentDto,
  StudentHistoryDto,
} from './dto/student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
import { toGuardianDto } from './guardian.mapper';
import { toMyChildDto } from './student.mapper';

@Injectable()
export class StudentsService {
  constructor(
    @InjectRepository(Student)
    private readonly students: Repository<Student>,
    @InjectRepository(StudentGuardian)
    private readonly links: Repository<StudentGuardian>,
    @InjectRepository(Guardian)
    private readonly guardians: Repository<Guardian>,
    @InjectRepository(StudentStatusHistory)
    private readonly statusHistory: Repository<StudentStatusHistory>,
    private readonly aadhaar: AadhaarService,
  ) {}

  async create(user: JwtPayload, dto: CreateStudentDto): Promise<StudentDto> {
    const schoolId = resolveSchoolId(user);
    if (!schoolId) {
      throw new ForbiddenException('Choose a school before creating a student');
    }

    const student = this.students.create({
      schoolId,
      admissionNumber: dto.admissionNumber,
      firstName: dto.firstName,
      lastName: dto.lastName,
      dob: dto.dob.slice(0, 10),
      gender: dto.gender ?? null,
      bloodGroup: dto.bloodGroup ?? null,
      aadhaar: dto.aadhaar ? this.aadhaar.encrypt(dto.aadhaar) : null,
      district: dto.district ?? null,
      email: dto.email ?? null,
      phone: dto.phone ?? null,
      address: dto.address ?? null,
      rollNumber: dto.rollNumber ?? null,
      boardRegistrationNumber: dto.boardRegistrationNumber ?? null,
      status: dto.status ?? StudentStatus.ACTIVE,
    });

    try {
      await this.students.save(student);
    } catch (error) {
      if (this.isDuplicateError(error)) {
        throw new ConflictException(
          'A student with this admission number already exists in this school',
        );
      }
      throw error;
    }

    await this.statusHistory.save(
      this.statusHistory.create({
        schoolId,
        studentId: student.id,
        fromStatus: null,
        toStatus: student.status,
        reason: 'Admission',
      }),
    );

    return this.toDto(student);
  }

  async findAll(
    user: JwtPayload,
    query: ListStudentsDto,
  ): Promise<PaginatedStudentsDto> {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;
    const schoolId = resolveSchoolId(user, query.schoolId);

    const queryBuilder = this.students.createQueryBuilder('student');

    if (schoolId) {
      queryBuilder.andWhere('student.schoolId = :schoolId', { schoolId });
    }
    if (query.search) {
      queryBuilder.andWhere(
        '(student.firstName ILIKE :search OR student.lastName ILIKE :search OR student.admissionNumber ILIKE :search)',
        { search: `%${query.search}%` },
      );
    }
    if (query.status) {
      queryBuilder.andWhere('student.status = :status', { status: query.status });
    }

    const [items, total] = await queryBuilder
      .orderBy('student.createdAt', 'DESC')
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount();

    return { items: items.map((student) => this.toDto(student)), total, page, limit };
  }

  async findOne(
    user: JwtPayload,
    id: string,
    childId?: string,
  ): Promise<StudentDto> {
    const student = await this.getScopedStudent(user, id, childId);
    const links = await this.links.find({
      where: { studentId: id },
      relations: { guardian: true },
    });

    return {
      ...this.toDto(student),
      guardians: links.map((link) => toGuardianDto(link.guardian)),
    };
  }

  async update(
    user: JwtPayload,
    id: string,
    dto: UpdateStudentDto,
  ): Promise<StudentDto> {
    const student = await this.getScopedStudent(user, id);
    const previousStatus = student.status;

    if (dto.admissionNumber !== undefined) student.admissionNumber = dto.admissionNumber;
    if (dto.firstName !== undefined) student.firstName = dto.firstName;
    if (dto.lastName !== undefined) student.lastName = dto.lastName;
    if (dto.dob !== undefined) student.dob = dto.dob.slice(0, 10);
    if (dto.gender !== undefined) student.gender = dto.gender;
    if (dto.bloodGroup !== undefined) student.bloodGroup = dto.bloodGroup;
    if (dto.aadhaar !== undefined) {
      student.aadhaar = dto.aadhaar ? this.aadhaar.encrypt(dto.aadhaar) : null;
    }
    if (dto.district !== undefined) student.district = dto.district;
    if (dto.email !== undefined) student.email = dto.email;
    if (dto.phone !== undefined) student.phone = dto.phone;
    if (dto.address !== undefined) student.address = dto.address;
    if (dto.rollNumber !== undefined) student.rollNumber = dto.rollNumber;
    if (dto.boardRegistrationNumber !== undefined) {
      student.boardRegistrationNumber = dto.boardRegistrationNumber;
    }
    if (dto.status !== undefined) student.status = dto.status;

    try {
      await this.students.save(student);
    } catch (error) {
      if (this.isDuplicateError(error)) {
        throw new ConflictException(
          'A student with this admission number already exists in this school',
        );
      }
      throw error;
    }

    if (student.status !== previousStatus) {
      await this.statusHistory.save(
        this.statusHistory.create({
          schoolId: student.schoolId,
          studentId: student.id,
          fromStatus: previousStatus,
          toStatus: student.status,
          reason: null,
        }),
      );
    }

    return this.toDto(student);
  }

  async history(
    user: JwtPayload,
    id: string,
  ): Promise<StudentHistoryDto[]> {
    await this.getScopedStudent(user, id);
    const rows = await this.statusHistory.find({
      where: { studentId: id },
      order: { changedAt: 'DESC' },
    });

    return rows.map((row) => ({
      id: row.id,
      fromStatus: row.fromStatus,
      toStatus: row.toStatus,
      reason: row.reason,
      changedAt: row.changedAt,
    }));
  }

  async mine(user: JwtPayload): Promise<MyChildDto[]> {
    const guardian = await this.guardians.findOne({
      where: { userId: user.sub },
    });

    if (!guardian) {
      return [];
    }

    const links = await this.links.find({
      where: { guardianId: guardian.id },
      relations: { student: true },
    });

    return links.map((link) => toMyChildDto(link.student));
  }

  async linkGuardian(
    user: JwtPayload,
    studentId: string,
    dto: LinkGuardianDto,
  ): Promise<StudentDto> {
    const student = await this.getScopedStudent(user, studentId);
    const guardian = await this.guardians.findOne({ where: { id: dto.guardianId } });

    if (!guardian || guardian.schoolId !== student.schoolId) {
      throw new NotFoundException('Guardian not found in this school');
    }

    const existing = await this.links.findOne({
      where: { studentId, guardianId: dto.guardianId },
    });
    if (existing) {
      throw new ConflictException('This guardian is already linked to the student');
    }

    await this.links.save(
      this.links.create({
        schoolId: student.schoolId,
        studentId,
        guardianId: dto.guardianId,
        isPrimary: dto.isPrimary ?? false,
      }),
    );

    return this.findOne(user, studentId);
  }

  async unlinkGuardian(
    user: JwtPayload,
    studentId: string,
    guardianId: string,
  ): Promise<{ message: string }> {
    const student = await this.getScopedStudent(user, studentId);
    const link = await this.links.findOne({
      where: { studentId, guardianId },
    });

    if (!link) {
      throw new NotFoundException('This guardian is not linked to the student');
    }

    await this.links.remove(link);
    return { message: 'Guardian unlinked from student.' };
  }

  private async getScopedStudent(
    user: JwtPayload,
    id: string,
    childId?: string,
  ): Promise<Student> {
    const student = await this.students.findOne({ where: { id } });

    if (!student) {
      throw new NotFoundException('Student not found');
    }

    if (user.roles.includes(RoleName.PARENT)) {
      await this.assertParentOwns(user, id);
    } else {
      const schoolId = resolveSchoolId(user);
      if (schoolId && student.schoolId !== schoolId) {
        throw new ForbiddenException('This student belongs to another school');
      }
    }

    if (childId && childId !== id) {
      throw new ForbiddenException('childId does not match the requested student');
    }

    return student;
  }

  private async assertParentOwns(user: JwtPayload, studentId: string): Promise<void> {
    const guardian = await this.guardians.findOne({
      where: { userId: user.sub },
    });

    if (!guardian) {
      throw new ForbiddenException('No parent profile is linked to this account');
    }

    const link = await this.links.findOne({
      where: { guardianId: guardian.id, studentId },
    });

    if (!link) {
      throw new ForbiddenException('This child does not belong to the logged-in parent');
    }

  }

  private isDuplicateError(error: unknown): boolean {
    return (
      typeof error === 'object' &&
      error !== null &&
      'code' in error &&
      error.code === '23505'
    );
  }

  private toDto(student: Student): StudentDto {
    return {
      id: student.id,
      schoolId: student.schoolId,
      admissionNumber: student.admissionNumber,
      firstName: student.firstName,
      lastName: student.lastName,
      dob: student.dob,
      gender: student.gender,
      bloodGroup: student.bloodGroup,
      aadhaarMasked: this.aadhaar.mask(student.aadhaar),
      district: student.district,
      email: student.email,
      phone: student.phone,
      address: student.address,
      rollNumber: student.rollNumber,
      boardRegistrationNumber: student.boardRegistrationNumber,
      status: student.status,
      createdAt: student.createdAt,
      updatedAt: student.updatedAt,
    };
  }

}
