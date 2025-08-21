import { FilterDto } from 'src/common/dto/filter.dto';
export declare class SellerFilterDto extends FilterDto {
    phoneNumber?: string;
    sortBy?: 'createdAt' | 'email' | 'fullName' | 'wallet';
    sortOrder?: 'asc' | 'desc';
}
