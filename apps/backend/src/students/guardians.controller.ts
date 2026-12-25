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
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { JwtPayload } from '../auth/interfaces/jwt-payload.interface';
import { STAFF_ROLES } from '../common/school-scope';
import { CreateGuardianDto } from './dto/create-guardian.dto';
import { GuardianDto, PaginatedGuardiansDto } from './dto/guardian.dto';
import { ListGuardiansDto } from './dto/list-guardians.dto';
import { UpdateGuardianDto } from './dto/update-guardian.dto';
import { GuardiansService } from './guardians.service';

@ApiTags('guardians')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(...STAFF_ROLES)
@Controller('guardians')
export class GuardiansController {
  constructor(private readonly guardiansService: GuardiansService) {}

  @Post()
  @ApiOperation({ summary: 'Create a guardian profile' })
  create(
    @CurrentUser() user: JwtPayload,
    @Body() dto: CreateGuardianDto,
  ): Promise<GuardianDto> {
    return this.guardiansService.create(user, dto);
  }

  @Get()
  @ApiOperation({ summary: 'List guardians, optionally for one student' })
  findAll(
    @CurrentUser() user: JwtPayload,
    @Query() query: ListGuardiansDto,
  ): Promise<PaginatedGuardiansDto> {
    return this.guardiansService.findAll(user, query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get one guardian' })
  findOne(
    @CurrentUser() user: JwtPayload,
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<GuardianDto> {
    return this.guardiansService.findOne(user, id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a guardian profile' })
  update(
    @CurrentUser() user: JwtPayload,
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateGuardianDto,
  ): Promise<GuardianDto> {
    return this.guardiansService.update(user, id, dto);
  }
}
