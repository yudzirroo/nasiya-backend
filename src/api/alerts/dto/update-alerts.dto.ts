import { PartialType } from '@nestjs/swagger';
import { CreateNotificationDto } from './create-alerts.dto';

export class UpdateNotificationDto extends PartialType(CreateNotificationDto) {}
