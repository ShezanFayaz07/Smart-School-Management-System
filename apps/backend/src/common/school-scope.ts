import { ForbiddenException } from '@nestjs/common';
import { JwtPayload } from '../auth/interfaces/jwt-payload.interface';
import { RoleName } from '../database/entities/role.entity';

export const STAFF_ROLES: RoleName[] = [
  RoleName.SUPER_ADMIN,
  RoleName.SCHOOL_ADMIN,
  RoleName.PRINCIPAL,
  RoleName.HOD,
  RoleName.TEACHER,
];

export function resolveSchoolId(
  user: JwtPayload,
  requestedSchoolId?: string,
): string | null {
  if (user.roles.includes(RoleName.SUPER_ADMIN)) {
    return requestedSchoolId ?? null;
  }

  if (!user.schoolId) {
    throw new ForbiddenException('This account has no school assigned');
  }

  if (requestedSchoolId && requestedSchoolId !== user.schoolId) {
    throw new ForbiddenException('Access to another school is not allowed');
  }

  return user.schoolId;
}
