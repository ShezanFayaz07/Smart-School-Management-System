import { ApiProperty } from '@nestjs/swagger';
import { SchoolStatus } from '../../database/entities/school.entity';

export class SchoolDto {
  @ApiProperty({ format: 'uuid' })
  id: string;

  @ApiProperty()
  code: string;

  @ApiProperty()
  name: string;

  @ApiProperty({ nullable: true })
  email: string | null;

  @ApiProperty({ nullable: true })
  phone: string | null;

  @ApiProperty({ nullable: true })
  address: string | null;

  @ApiProperty({ enum: SchoolStatus })
  status: SchoolStatus;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}

export class PaginatedSchoolsDto {
  @ApiProperty({ type: [SchoolDto] })
  items: SchoolDto[];

  @ApiProperty()
  total: number;

  @ApiProperty()
  page: number;

  @ApiProperty()
  limit: number;
}
