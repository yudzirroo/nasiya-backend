import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Req,
  Query,
} from '@nestjs/common';
import { AlertsService } from './alerts.service';
import { ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { AuthGuard } from 'src/common/guard/auth.guard';
import { Request } from 'express';
import { FilterDto } from 'src/common/dto/filter.dto';
import { CreateNotificationDto } from './dto/create-alerts.dto';
import { UpdateNotificationDto } from './dto/update-alerts.dto';

@Controller('notification')
export class AlertsController {
  constructor(private readonly notificationService: AlertsService) {}

  @ApiBearerAuth()
  @UseGuards(AuthGuard)
  @Post()
  create(
    @Body() createNotificationDto: CreateNotificationDto,
    @Req() req: Request,
  ) {
    const userId = req['user'].id;
    return this.notificationService.create(createNotificationDto, userId);
  }

  @ApiBearerAuth()
  @UseGuards(AuthGuard)
  @Get()
  @ApiQuery({ name: 'search', required: false, type: String })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiQuery({ name: 'debtorId', required: false, type: String })
  findAll(
    @Req() req: Request,
    @Query() filter: FilterDto,
    @Query('debtorId') debtorId?: string,
  ) {
    const userId = req['user'].id;
    return this.notificationService.findAll(filter, debtorId, userId);
  }

  @ApiBearerAuth()
  @UseGuards(AuthGuard)
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.notificationService.findOne(id);
  }

  @ApiBearerAuth()
  @UseGuards(AuthGuard)
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateNotificationDto: UpdateNotificationDto,
    @Req() req: Request,
  ) {
    const userId = req['user'].id;
    return this.notificationService.update(id, updateNotificationDto, userId);
  }

  @ApiBearerAuth()
  @UseGuards(AuthGuard)
  @Delete(':id')
  remove(@Param('id') id: string, @Req() req: Request) {
    const userId = req['user'].id;

    return this.notificationService.remove(id, userId);
  }
}
