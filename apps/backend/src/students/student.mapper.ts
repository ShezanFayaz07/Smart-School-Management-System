import { Student } from '../database/entities/student.entity';
import { MyChildDto } from './dto/student.dto';

export function toMyChildDto(student: Student): MyChildDto {
  return {
    id: student.id,
    firstName: student.firstName,
    lastName: student.lastName,
    admissionNumber: student.admissionNumber,
    schoolId: student.schoolId,
    status: student.status,
  };
}
