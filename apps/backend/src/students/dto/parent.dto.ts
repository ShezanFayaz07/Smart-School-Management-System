import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { RoleName } from '../../database/entities/role.entity';
import { MyChildDto } from './student.dto';

export class ParentDto {
  @ApiProperty({ format: 'uuid' })
  id: string;

  @ApiProperty({ format: 'uuid' })
  userId: string;

  @ApiProperty()
  email: string;

  @ApiProperty()
  fullName: string;

  @ApiProperty({ format: 'uuid' })
  schoolId: string;

  @ApiProperty({ type: [String], enum: RoleName })
  roles: RoleName[];

  @ApiProperty({ type: [MyChildDto] })
  children: MyChildDto[];
}

export class PaginatedParentsDto {
  @ApiProperty({ type: [ParentDto] })
  items: ParentDto[];

  @ApiProperty()
  total: number;

  @ApiProperty()
  page: number;

  @ApiProperty()
  limit: number;
}
