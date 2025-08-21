import { BorrowersService } from './borrowers.service';
import { CreateDebtorDto } from './dto/create-debtor.dto';
import { UpdateDebtorDto } from './dto/update-debtor.dto';
import { Request } from 'express';
import { DebtorFilterDto } from './dto/debtor-filter.dto';
export declare class BorrowersController {
    private readonly debtorService;
    constructor(debtorService: BorrowersService);
    create(createDebtorDto: CreateDebtorDto, req: Request): Promise<{
        status_code: number;
        message: string;
        data: any;
        meta: any;
    }>;
    findAll(filter: DebtorFilterDto, req: Request): Promise<{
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
    update(id: string, updateDebtorDto: UpdateDebtorDto, req: Request): Promise<{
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
