import { ApiProperty } from '@nestjs/swagger';
import { RoleName } from '../../database/entities/role.entity';

export class RoleDto {
  @ApiProperty({ format: 'uuid' })
  id: string;

  @ApiProperty({ enum: RoleName })
  name: RoleName;

  @ApiProperty({ format: 'uuid', nullable: true })
  schoolId: string | null;
}
