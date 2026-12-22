import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Roles } from '../auth/decorators/roles.decorator';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { RoleName } from '../database/entities/role.entity';
import { ListUsersDto } from './dto/list-users.dto';
import { RoleDto } from './dto/role.dto';
import { PaginatedUsersDto, UserDto } from './dto/user.dto';
import { UpdateUserStatusDto } from './dto/update-user-status.dto';
import { UsersService } from './users.service';

@ApiTags('users')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(RoleName.SUPER_ADMIN)
@Controller()
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('users')
  @ApiOperation({ summary: 'List platform users with filters and pagination' })
  findAll(@Query() query: ListUsersDto): Promise<PaginatedUsersDto> {
    return this.usersService.findAll(query);
  }

  @Patch('users/:id/status')
  @ApiOperation({ summary: 'Activate or deactivate a user' })
  updateStatus(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateUserStatusDto,
  ): Promise<UserDto> {
    return this.usersService.updateStatus(id, dto);
  }

  @Get('roles')
  @ApiOperation({ summary: 'List available roles' })
  findRoles(): Promise<RoleDto[]> {
    return this.usersService.findRoles();
  }
}
