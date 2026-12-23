import { ApiProperty } from '@nestjs/swagger';
import { RoleName } from '../../database/entities/role.entity';

export class SchoolAdminDto {
  @ApiProperty({ format: 'uuid' })
  id: string;

  @ApiProperty()
  email: string;

  @ApiProperty()
  fullName: string;

  @ApiProperty({ format: 'uuid' })
  schoolId: string;

  @ApiProperty({ type: [String], enum: RoleName })
  roles: string[];

  @ApiProperty()
  mustChangePassword: boolean;
}
