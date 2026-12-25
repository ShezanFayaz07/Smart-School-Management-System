import { Guardian } from '../database/entities/guardian.entity';
import { GuardianDto } from './dto/guardian.dto';

export function toGuardianDto(guardian: Guardian): GuardianDto {
  return {
    id: guardian.id,
    schoolId: guardian.schoolId,
    userId: guardian.userId,
    fullName: guardian.fullName,
    relation: guardian.relation,
    phone: guardian.phone,
    email: guardian.email,
    address: guardian.address,
  };
}
