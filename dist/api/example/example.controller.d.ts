import { ExampleService } from './example.service';
import { Request } from 'express';
import { CreateSampleDto } from './dto/create-example.dto';
import { SampleFilterDto } from './dto/example-filter.dto';
import { UpdateSampleDto } from './dto/update-example.dto';
export declare class ExampleController {
    private readonly sampleService;
    constructor(sampleService: ExampleService);
    create(createSampleDto: CreateSampleDto, req: Request): Promise<{
        status_code: number;
        message: string;
        data: any;
        meta: any;
    }>;
    findAll(query: SampleFilterDto, req: Request): Promise<{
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
    update(id: string, updateSampleDto: UpdateSampleDto, req: Request): Promise<{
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
