import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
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
import { CreateParentDto } from './dto/create-parent.dto';
import { ListParentsDto } from './dto/list-parents.dto';
import { PaginatedParentsDto, ParentDto } from './dto/parent.dto';
import { ParentsService } from './parents.service';

@ApiTags('parents')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(...STAFF_ROLES)
@Controller('parents')
export class ParentsController {
  constructor(private readonly parentsService: ParentsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a parent login and guardian profile' })
  create(
    @CurrentUser() user: JwtPayload,
    @Body() dto: CreateParentDto,
  ): Promise<ParentDto> {
    return this.parentsService.create(user, dto);
  }

  @Get()
  @ApiOperation({ summary: 'List parent accounts with search and pagination' })
  findAll(
    @CurrentUser() user: JwtPayload,
    @Query() query: ListParentsDto,
  ): Promise<PaginatedParentsDto> {
    return this.parentsService.findAll(user, query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get one parent with their children' })
  findOne(
    @CurrentUser() user: JwtPayload,
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<ParentDto> {
    return this.parentsService.findOne(user, id);
  }
}
