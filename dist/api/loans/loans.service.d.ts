import { CreateDebtDto } from './dto/create-debt.dto';
import { UpdateDebtDto } from './dto/update-debt.dto';
import { PrismaService } from 'src/common/prisma/prisma.service';
import { DebtFilterDto } from './dto/debt-filter.dto';
import { DebtDaterDto } from './dto/debt-date.dto';
export declare class LoansService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(createDebtDto: CreateDebtDto, userId: string): Promise<{
        status_code: number;
        message: string;
        data: any;
        meta: any;
    }>;
    oneMonthPay(debtId: string): Promise<{
        status_code: number;
        message: string;
        data: any;
        meta: any;
    }>;
    anyQuantityPay(debtId: string, amount: bigint): Promise<{
        status_code: number;
        message: string;
        data: any;
        meta: any;
    }>;
    manyMonthPay(debtId: string, monthCount: number): Promise<{
        status_code: number;
        message: string;
        data: any;
        meta: any;
    }>;
    paymentsHistory(sellerId: string): Promise<{
        status_code: number;
        message: string;
        data: any;
        meta: any;
    }>;
    debtDate(filter: DebtDaterDto, sellerId: string): Promise<{
        status_code: number;
        message: string;
        data: any;
        meta: any;
    }>;
    findAll(filter: DebtFilterDto, sellerId: string): Promise<{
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
    update(id: string, updateDebtDto: UpdateDebtDto): Promise<{
        status_code: number;
        message: string;
        data: any;
        meta: any;
    }>;
    remove(id: string): Promise<{
        status_code: number;
        message: string;
        data: any;
        meta: any;
    }>;
}
