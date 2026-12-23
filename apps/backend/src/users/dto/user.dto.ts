import { ApiProperty } from '@nestjs/swagger';
import { RoleName } from '../../database/entities/role.entity';
import { UserStatus } from '../../database/entities/user.entity';

export class UserDto {
  @ApiProperty({ format: 'uuid' })
  id: string;

  @ApiProperty()
  email: string;

  @ApiProperty()
  fullName: string;

  @ApiProperty({ format: 'uuid', nullable: true })
  schoolId: string | null;

  @ApiProperty({ type: [String], enum: RoleName })
  roles: string[];

  @ApiProperty({ enum: UserStatus })
  status: UserStatus;
}

export class PaginatedUsersDto {
  @ApiProperty({ type: [UserDto] })
  items: UserDto[];

  @ApiProperty()
  total: number;

  @ApiProperty()
  page: number;

  @ApiProperty()
  limit: number;
}
