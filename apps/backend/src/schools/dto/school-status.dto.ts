import { ApiProperty } from '@nestjs/swagger';
import { IsEnum } from 'class-validator';
import { SchoolStatus } from '../../database/entities/school.entity';

export class SchoolStatusDto {
  @ApiProperty({ enum: SchoolStatus })
  @IsEnum(SchoolStatus)
  status: SchoolStatus;
}
