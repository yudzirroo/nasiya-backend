import { AlertsService } from './alerts.service';
import { Request } from 'express';
import { FilterDto } from 'src/common/dto/filter.dto';
import { CreateNotificationDto } from './dto/create-alerts.dto';
import { UpdateNotificationDto } from './dto/update-alerts.dto';
export declare class AlertsController {
    private readonly notificationService;
    constructor(notificationService: AlertsService);
    create(createNotificationDto: CreateNotificationDto, req: Request): Promise<{
        status_code: number;
        message: string;
        data: any;
        meta: any;
    }>;
    findAll(req: Request, filter: FilterDto, debtorId?: string): Promise<{
        status_code: number;
        message: string;
        data: any;
        meta: any;
    }>;
    findOne(id: string): Promise<{
        status_code: number;
        message: string;
        data: any;
        meta: any;
    }>;
    update(id: string, updateNotificationDto: UpdateNotificationDto, req: Request): Promise<{
        status_code: number;
        message: string;
        data: any;
        meta: any;
    }>;
    remove(id: string, req: Request): Promise<{
        status_code: number;
        message: string;
        data: any;
        meta: any;
    }>;
}
