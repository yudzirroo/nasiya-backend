import { LoanPhotoService } from './loan-photo.service';
import { CreateImgOfDebtDto } from './dto/create-loan-photo.dto';
import { UpdateImgOfDebtDto } from './dto/update-loan-photo.dto';
export declare class LoanPhotoController {
    private readonly imgOfDebtService;
    constructor(imgOfDebtService: LoanPhotoService);
    create(createImgOfDebtDto: CreateImgOfDebtDto): Promise<{
        status_code: number;
        message: string;
        data: any;
        meta: any;
    }>;
    findAll(debtId?: string): Promise<{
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
    update(id: string, updateImgOfDebtDto: UpdateImgOfDebtDto): Promise<{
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
