import { ApiProperty } from '@nestjs/swagger';
import { RoleName } from '../../database/entities/role.entity';

export class UserDto {
  @ApiProperty({ format: 'uuid' })
  id: string;

  @ApiProperty()
  email: string;

  @ApiProperty()
  fullName: string;

  @ApiProperty({ type: [String], enum: RoleName })
  roles: string[];

  @ApiProperty({ format: 'uuid', nullable: true })
  schoolId: string | null;

  @ApiProperty()
  mustChangePassword: boolean;
}

export class AuthResponseDto {
  @ApiProperty()
  accessToken: string;

  @ApiProperty()
  refreshToken: string;

  @ApiProperty()
  expiresIn: number;

  @ApiProperty({ type: UserDto })
  user: UserDto;
}

export class MessageDto {
  @ApiProperty()
  message: string;
}
