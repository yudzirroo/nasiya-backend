import { BorrowerPhotoService } from './borrower-photo.service';
import { CreateImgOfDebtorDto } from './dto/create-borrower-photo.dto';
import { UpdateImgOfDebtorDto } from './dto/update-borrower-photo.dto';
export declare class BorrowerPhotoController {
    private readonly imgOfDebtorService;
    constructor(imgOfDebtorService: BorrowerPhotoService);
    create(createImgOfDebtorDto: CreateImgOfDebtorDto): Promise<{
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
    update(id: string, updateImgOfDebtorDto: UpdateImgOfDebtorDto): Promise<{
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
