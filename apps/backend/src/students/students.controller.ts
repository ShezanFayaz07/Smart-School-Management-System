import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Roles } from '../auth/decorators/roles.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { JwtPayload } from '../auth/interfaces/jwt-payload.interface';
import { STAFF_ROLES } from '../common/school-scope';
import { RoleName } from '../database/entities/role.entity';
import { CreateStudentDto } from './dto/create-student.dto';
import { LinkGuardianDto } from './dto/link-guardian.dto';
import { ListStudentsDto } from './dto/list-students.dto';
import { MyChildDto, PaginatedStudentsDto, StudentDto, StudentHistoryDto } from './dto/student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
import { StudentsService } from './students.service';

@ApiTags('students')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('students')
export class StudentsController {
  constructor(private readonly studentsService: StudentsService) {}

  @Get('mine')
  @Roles(RoleName.PARENT)
  @ApiOperation({ summary: "List the logged-in parent's children" })
  mine(@CurrentUser() user: JwtPayload): Promise<MyChildDto[]> {
    return this.studentsService.mine(user);
  }

  @Post()
  @Roles(...STAFF_ROLES)
  @ApiOperation({ summary: 'Admit a student' })
  create(
    @CurrentUser() user: JwtPayload,
    @Body() dto: CreateStudentDto,
  ): Promise<StudentDto> {
    return this.studentsService.create(user, dto);
  }

  @Get()
  @Roles(...STAFF_ROLES)
  @ApiOperation({ summary: 'List students with search, status filter and pagination' })
  findAll(
    @CurrentUser() user: JwtPayload,
    @Query() query: ListStudentsDto,
  ): Promise<PaginatedStudentsDto> {
    return this.studentsService.findAll(user, query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get one student with guardians; parents only see their own child' })
  findOne(
    @CurrentUser() user: JwtPayload,
    @Param('id', ParseUUIDPipe) id: string,
    @Query('childId') childId?: string,
  ): Promise<StudentDto> {
    return this.studentsService.findOne(user, id, childId);
  }

  @Patch(':id')
  @Roles(...STAFF_ROLES)
  @ApiOperation({ summary: 'Update a student profile' })
  update(
    @CurrentUser() user: JwtPayload,
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateStudentDto,
  ): Promise<StudentDto> {
    return this.studentsService.update(user, id, dto);
  }

  @Get(':id/history')
  @Roles(...STAFF_ROLES)
  @ApiOperation({ summary: 'Get the status history of a student' })
  history(
    @CurrentUser() user: JwtPayload,
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<StudentHistoryDto[]> {
    return this.studentsService.history(user, id);
  }

  @Post(':id/guardians')
  @Roles(...STAFF_ROLES)
  @ApiOperation({ summary: 'Link a guardian to a student' })
  linkGuardian(
    @CurrentUser() user: JwtPayload,
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: LinkGuardianDto,
  ): Promise<StudentDto> {
    return this.studentsService.linkGuardian(user, id, dto);
  }

  @Delete(':id/guardians/:guardianId')
  @Roles(...STAFF_ROLES)
  @ApiOperation({ summary: 'Unlink a guardian from a student' })
  unlinkGuardian(
    @CurrentUser() user: JwtPayload,
    @Param('id', ParseUUIDPipe) id: string,
    @Param('guardianId', ParseUUIDPipe) guardianId: string,
  ): Promise<{ message: string }> {
    return this.studentsService.unlinkGuardian(user, id, guardianId);
  }
}
