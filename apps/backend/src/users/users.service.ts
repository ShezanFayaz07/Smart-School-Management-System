import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { IsNull, Repository } from 'typeorm';
import { Role } from '../database/entities/role.entity';
import { User, UserStatus } from '../database/entities/user.entity';
import { ListUsersDto } from './dto/list-users.dto';
import { RoleDto } from './dto/role.dto';
import { PaginatedUsersDto, UserDto } from './dto/user.dto';
import { UpdateUserStatusDto } from './dto/update-user-status.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly users: Repository<User>,
    @InjectRepository(Role)
    private readonly roles: Repository<Role>,
  ) {}

  async findAll(query: ListUsersDto): Promise<PaginatedUsersDto> {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;

    const queryBuilder = this.users
      .createQueryBuilder('user')
      .leftJoinAndSelect('user.roles', 'userRole')
      .leftJoinAndSelect('userRole.role', 'role');

    if (query.search) {
      queryBuilder.andWhere(
        '(user.email ILIKE :search OR user.fullName ILIKE :search)',
        { search: `%${query.search}%` },
      );
    }
    if (query.schoolId) {
      queryBuilder.andWhere('user.schoolId = :schoolId', {
        schoolId: query.schoolId,
      });
    }
    if (query.role) {
      queryBuilder.andWhere(
        'EXISTS (SELECT 1 FROM user_roles ur INNER JOIN roles r ON r.id = ur.role_id WHERE ur.user_id = user.id AND r.name = :roleName)',
        { roleName: query.role },
      );
    }

    const [items, total] = await queryBuilder
      .orderBy('user.createdAt', 'DESC')
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount();

    return { items: items.map((user) => this.toDto(user)), total, page, limit };
  }

  async updateStatus(
    id: string,
    dto: UpdateUserStatusDto,
    currentUserId: string,
  ): Promise<UserDto> {
    if (id === currentUserId && dto.status === UserStatus.INACTIVE) {
      throw new BadRequestException('You cannot deactivate your own account');
    }

    const user = await this.users.findOne({
      where: { id },
      relations: { roles: { role: true } },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    user.status = dto.status;
    await this.users.save(user);
    return this.toDto(user);
  }

  async findRoles(schoolId?: string): Promise<RoleDto[]> {
    const roles = await this.roles.find({
      where: schoolId ? [{ schoolId }, { schoolId: IsNull() }] : undefined,
      order: { name: 'ASC' },
    });
    return roles.map((role) => ({
      id: role.id,
      name: role.name,
      schoolId: role.schoolId,
    }));
  }

  private toDto(user: User): UserDto {
    return {
      id: user.id,
      email: user.email,
      fullName: user.fullName,
      schoolId: user.schoolId,
      roles: user.roles.map((userRole) => userRole.role.name),
      status: user.status,
    };
  }
}
