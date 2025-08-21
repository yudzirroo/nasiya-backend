import { PrismaService } from 'src/common/prisma/prisma.service';
import { CreateImgOfDebtDto } from './dto/create-loan-photo.dto';
import { UpdateImgOfDebtDto } from './dto/update-loan-photo.dto';
export declare class LoanPhotoService {
    private readonly prisma;
    constructor(prisma: PrismaService);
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
