import { AdminService } from './admin.service';
import { CreateAdminDto } from './dto/create-admin.dto';
import { UpdateAdminDto } from './dto/update-admin.dto';
import { AdminFilterDto } from './dto/admin-filter.dto';
import { VerifyDto } from './dto/verify-otp.dto';
import { LoginDto } from './dto/admin-login.dto';
import { Request } from 'express';
export declare class AdminController {
    private readonly adminService;
    constructor(adminService: AdminService);
    createSuper(createAdminDto: CreateAdminDto, filter: AdminFilterDto): Promise<{
        status_code: number;
        message: string;
        data: any;
        meta: any;
    }>;
    verifyOtp(verifyDto: VerifyDto): Promise<{
        status_code: number;
        message: string;
    }>;
    login(loginDto: LoginDto): Promise<{
        status_code: number;
        message: string;
        data: any;
        meta: any;
    }>;
    sendOtp(sendOtpDto: {
        email: string;
    }): Promise<{
        status_code: number;
        message: string;
        data: any;
        meta: any;
    }>;
    refreshTokens(data: {
        refreshToken: string;
    }): Promise<{
        status_code: number;
        message: string;
        data: any;
        meta: any;
    }>;
    create(createAdminDto: CreateAdminDto): Promise<{
        status_code: number;
        message: string;
        data: any;
        meta: any;
    }>;
    findAll(filter: AdminFilterDto): Promise<{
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
    update(id: string, updateAdminDto: UpdateAdminDto, req: Request): Promise<{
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
    logout(req: Request): Promise<{
        status_code: number;
        message: string;
        data: any;
        meta: any;
    }>;
}
