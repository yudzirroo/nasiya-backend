import { Status, AdminRole } from '@prisma/client';
import { FilterDto } from 'src/common/dto/filter.dto';
export declare class AdminFilterDto extends FilterDto {
    status?: Status;
    role?: AdminRole;
    sortBy?: 'createdAt' | 'email';
    sortOrder?: 'asc' | 'desc';
}
