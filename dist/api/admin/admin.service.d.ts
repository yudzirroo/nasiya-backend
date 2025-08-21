import { CreateAdminDto } from './dto/create-admin.dto';
import { UpdateAdminDto } from './dto/update-admin.dto';
import { PrismaService } from 'src/common/prisma/prisma.service';
import { MailService } from 'src/common/mailer/mailer.service';
import { VerifyDto } from './dto/verify-otp.dto';
import { AdminFilterDto } from './dto/admin-filter.dto';
import { LoginDto } from './dto/admin-login.dto';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';
export declare class AdminService {
    private readonly prisma;
    private readonly mailService;
    private readonly jwtService;
    constructor(prisma: PrismaService, mailService: MailService, jwtService: JwtService);
    createSuper(createAdminDto: CreateAdminDto): Promise<{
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
    verifyOtp(verifyDto: VerifyDto): Promise<{
        status_code: number;
        message: string;
    }>;
    sendOtp(email: string): Promise<{
        status_code: number;
        message: string;
        data: any;
        meta: any;
    }>;
    login(loginDto: LoginDto): Promise<{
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
    refreshToken(refreshToken: string): Promise<{
        status_code: number;
        message: string;
        data: any;
        meta: any;
    }>;
    logout(adminId: string): Promise<{
        status_code: number;
        message: string;
        data: any;
        meta: any;
    }>;
}
