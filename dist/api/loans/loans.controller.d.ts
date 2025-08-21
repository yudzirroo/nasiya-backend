import { LoansService } from './loans.service';
import { CreateDebtDto } from './dto/create-debt.dto';
import { UpdateDebtDto } from './dto/update-debt.dto';
import { Request } from 'express';
import { DebtFilterDto } from './dto/debt-filter.dto';
import { DebtDaterDto } from './dto/debt-date.dto';
export declare class LoansController {
    private readonly debtService;
    constructor(debtService: LoansService);
    pay(req: Request): Promise<{
        status_code: number;
        message: string;
        data: any;
        meta: any;
    }>;
    create(createDebtDto: CreateDebtDto, req: Request): Promise<{
        status_code: number;
        message: string;
        data: any;
        meta: any;
    }>;
    oneMonthPay(data: {
        debtId: string;
    }): Promise<{
        status_code: number;
        message: string;
        data: any;
        meta: any;
    }>;
    anyQuantityPay(data: {
        debtId: string;
        amount: number;
    }): Promise<{
        status_code: number;
        message: string;
        data: any;
        meta: any;
    }>;
    manyMonthPay(data: {
        debtId: string;
        monthCount: number;
    }): Promise<{
        status_code: number;
        message: string;
        data: any;
        meta: any;
    }>;
    debtDate(data: DebtDaterDto, req: Request): Promise<{
        status_code: number;
        message: string;
        data: any;
        meta: any;
    }>;
    findAll(filter: DebtFilterDto, req: Request): Promise<{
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
