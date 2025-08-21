import { PrismaService } from 'src/common/prisma/prisma.service';
import { CreatePhoneOfDebtorDto } from './dto/create-borrower-phone.dto';
import { UpdatePhoneOfDebtorDto } from './dto/update-borrower-phone.dto';
export declare class BorrowerPhoneService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(createPhoneOfDebtorDto: CreatePhoneOfDebtorDto): Promise<{
        status_code: number;
        message: string;
        data: any;
        meta: any;
    }>;
    findAll(debtorId?: string): Promise<{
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
    update(id: string, updatePhoneOfDebtorDto: UpdatePhoneOfDebtorDto): Promise<{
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
