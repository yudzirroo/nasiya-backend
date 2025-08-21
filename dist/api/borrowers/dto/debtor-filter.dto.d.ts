import { FilterDto } from 'src/common/dto/filter.dto';
export declare class DebtorFilterDto extends FilterDto {
    sortBy?: 'createdAt' | 'name';
    sortOrder?: 'asc' | 'desc';
}
