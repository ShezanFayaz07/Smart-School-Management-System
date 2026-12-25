import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  BloodGroup,
  Gender,
  StudentStatus,
} from '../../database/entities/student.entity';
import { GuardianDto } from './guardian.dto';

export class StudentDto {
  @ApiProperty({ format: 'uuid' })
  id: string;

  @ApiProperty({ format: 'uuid' })
  schoolId: string;

  @ApiProperty()
  admissionNumber: string;

  @ApiProperty()
  firstName: string;

  @ApiProperty()
  lastName: string;

  @ApiProperty()
  dob: string;

  @ApiPropertyOptional({ enum: Gender, nullable: true })
  gender: Gender | null;

  @ApiPropertyOptional({ enum: BloodGroup, nullable: true })
  bloodGroup: BloodGroup | null;

  @ApiProperty({ nullable: true, example: 'XXXXXXXX9012' })
  aadhaarMasked: string | null;

  @ApiPropertyOptional({ nullable: true })
  district: string | null;

  @ApiPropertyOptional({ nullable: true })
  email: string | null;

  @ApiPropertyOptional({ nullable: true })
  phone: string | null;

  @ApiPropertyOptional({ nullable: true })
  address: string | null;

  @ApiPropertyOptional({ nullable: true })
  rollNumber: string | null;

  @ApiPropertyOptional({ nullable: true })
  boardRegistrationNumber: string | null;

  @ApiProperty({ enum: StudentStatus })
  status: StudentStatus;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;

  @ApiPropertyOptional({ type: [GuardianDto] })
  guardians?: GuardianDto[];
}

export class PaginatedStudentsDto {
  @ApiProperty({ type: [StudentDto] })
  items: StudentDto[];

  @ApiProperty()
  total: number;

  @ApiProperty()
  page: number;

  @ApiProperty()
  limit: number;
}

export class StudentHistoryDto {
  @ApiProperty({ format: 'uuid' })
  id: string;

  @ApiProperty({ nullable: true })
  fromStatus: string | null;

  @ApiProperty()
  toStatus: string;

  @ApiProperty({ nullable: true })
  reason: string | null;

  @ApiProperty()
  changedAt: Date;
}

export class MyChildDto {
  @ApiProperty({ format: 'uuid' })
  id: string;

  @ApiProperty()
  firstName: string;

  @ApiProperty()
  lastName: string;

  @ApiProperty()
  admissionNumber: string;

  @ApiProperty({ format: 'uuid' })
  schoolId: string;

  @ApiProperty({ enum: StudentStatus })
  status: StudentStatus;
}
