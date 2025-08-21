import { PrismaService } from 'src/common/prisma/prisma.service';
import { FilterDto } from 'src/common/dto/filter.dto';
import { CreateNotificationDto } from './dto/create-alerts.dto';
import { UpdateNotificationDto } from './dto/update-alerts.dto';
export declare class AlertsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(createNotificationDto: CreateNotificationDto, userId: string): Promise<{
        status_code: number;
        message: string;
        data: any;
        meta: any;
    }>;
    findAll(filter: FilterDto, debtorId?: string, userId?: string): Promise<{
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
    update(id: string, updateNotificationDto: UpdateNotificationDto, userId: string): Promise<{
        status_code: number;
        message: string;
        data: any;
        meta: any;
    }>;
    remove(id: string, userId: string): Promise<{
        status_code: number;
        message: string;
        data: any;
        meta: any;
    }>;
}
