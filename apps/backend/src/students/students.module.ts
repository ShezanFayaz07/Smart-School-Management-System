import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '../auth/auth.module';
import { Guardian } from '../database/entities/guardian.entity';
import { Role } from '../database/entities/role.entity';
import { StudentGuardian } from '../database/entities/student-guardian.entity';
import { StudentStatusHistory } from '../database/entities/student-status-history.entity';
import { Student } from '../database/entities/student.entity';
import { User } from '../database/entities/user.entity';
import { UserRole } from '../database/entities/user-role.entity';
import { AadhaarService } from './aadhaar.service';
import { GuardiansController } from './guardians.controller';
import { GuardiansService } from './guardians.service';
import { ParentsController } from './parents.controller';
import { ParentsService } from './parents.service';
import { StudentsController } from './students.controller';
import { StudentsService } from './students.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Student,
      Guardian,
      StudentGuardian,
      StudentStatusHistory,
      User,
      Role,
      UserRole,
    ]),
    AuthModule,
  ],
  controllers: [StudentsController, GuardiansController, ParentsController],
  providers: [AadhaarService, StudentsService, GuardiansService, ParentsService],
})
export class StudentsModule {}
