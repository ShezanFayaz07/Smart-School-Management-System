import {
  Body,
  Controller,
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
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { RoleName } from '../database/entities/role.entity';
import { SchoolsService } from './schools.service';
import { CreateSchoolAdminDto } from './dto/create-school-admin.dto';
import { CreateSchoolDto } from './dto/create-school.dto';
import { ListSchoolsDto } from './dto/list-schools.dto';
import { PaginatedSchoolsDto, SchoolDto } from './dto/school.dto';
import { SchoolAdminDto } from './dto/school-admin.dto';
import { SchoolStatusDto } from './dto/school-status.dto';
import { UpdateSchoolDto } from './dto/update-school.dto';

@ApiTags('schools')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(RoleName.SUPER_ADMIN)
@Controller('schools')
export class SchoolsController {
  constructor(private readonly schoolsService: SchoolsService) {}

  @Get()
  @ApiOperation({ summary: 'List schools with search, status filter and pagination' })
  findAll(@Query() query: ListSchoolsDto): Promise<PaginatedSchoolsDto> {
    return this.schoolsService.findAll(query);
  }

  @Post()
  @ApiOperation({ summary: 'Register a new school' })
  create(@Body() dto: CreateSchoolDto): Promise<SchoolDto> {
    return this.schoolsService.create(dto);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get one school' })
  findOne(@Param('id', ParseUUIDPipe) id: string): Promise<SchoolDto> {
    return this.schoolsService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update school details' })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateSchoolDto,
  ): Promise<SchoolDto> {
    return this.schoolsService.update(id, dto);
  }

  @Patch(':id/status')
  @ApiOperation({ summary: 'Activate or deactivate a school' })
  changeStatus(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: SchoolStatusDto,
  ): Promise<SchoolDto> {
    return this.schoolsService.changeStatus(id, dto);
  }

  @Post(':id/admin')
  @ApiOperation({ summary: 'Create the school admin account for a school' })
  createAdmin(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: CreateSchoolAdminDto,
  ): Promise<SchoolAdminDto> {
    return this.schoolsService.createAdmin(id, dto);
  }
}
