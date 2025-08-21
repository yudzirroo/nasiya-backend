import { PrismaService } from 'src/common/prisma/prisma.service';
import { AdminRole } from '@prisma/client';
import { CreateSampleDto } from './dto/create-example.dto';
import { SampleFilterDto } from './dto/example-filter.dto';
import { UpdateSampleDto } from './dto/update-example.dto';
export declare class ExampleService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(createSampleDto: CreateSampleDto, userId: string): Promise<{
        status_code: number;
        message: string;
        data: any;
        meta: any;
    }>;
    findAll(filter: SampleFilterDto, userId: string): Promise<{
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
    update(id: string, updateSampleDto: UpdateSampleDto, user: {
        id: string;
        role: AdminRole;
    }): Promise<{
        status_code: number;
        message: string;
        data: any;
        meta: any;
    }>;
    remove(id: string, user: {
        id: string;
        role: AdminRole;
    }): Promise<{
        status_code: number;
        message: string;
        data: any;
        meta: any;
    }>;
}
