import { CreateDebtorDto } from './dto/create-debtor.dto';
import { UpdateDebtorDto } from './dto/update-debtor.dto';
import { PrismaService } from 'src/common/prisma/prisma.service';
import { DebtorFilterDto } from './dto/debtor-filter.dto';
import { AdminRole } from '@prisma/client';
export declare class BorrowersService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(createDebtorDto: CreateDebtorDto, userId: string): Promise<{
        status_code: number;
        message: string;
        data: any;
        meta: any;
    }>;
    findAll(filter: DebtorFilterDto, userId: string): Promise<{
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
    update(id: string, updateDebtorDto: UpdateDebtorDto, user: {
        id: string;
        role: AdminRole;
    }): Promise<{
        status_code: number;
        message: string;
        data: any;
        meta: any;
    }>;
    remove(id: string, user: {
        id: string;
        role: AdminRole;
    }): Promise<{
        status_code: number;
        message: string;
        data: any;
        meta: any;
    }>;
}
