import { FilterDto } from 'src/common/dto/filter.dto';
export declare class SampleFilterDto extends FilterDto {
    status?: boolean;
    sortBy?: 'createdAt' | 'text';
    sortOrder?: 'asc' | 'desc';
}
