import { PrismaService } from 'src/common/prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
import { MailService } from 'src/common/mailer/mailer.service';
import { LoginDto } from '../admin/dto/admin-login.dto';
import { VerifyDto } from '../admin/dto/verify-otp.dto';
import { Request } from 'express';
import { CreateSellerDto } from './dto/create-vendors.dto';
import { SellerFilterDto } from './dto/vendors-filter.dto';
import { UpdateSellerDto } from './dto/update-vendors.dto';
export declare class VendorsService {
    private readonly prisma;
    private readonly mailService;
    private readonly jwtService;
    constructor(prisma: PrismaService, mailService: MailService, jwtService: JwtService);
    me(id: string): Promise<{
        status_code: number;
        message: string;
        data: any;
        meta: any;
    }>;
    create(createSellerDto: CreateSellerDto): Promise<{
        status_code: number;
        message: string;
        data: any;
        meta: any;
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
    refreshToken(refreshToken: string): Promise<{
        status_code: number;
        message: string;
        data: any;
        meta: any;
    }>;
    verifyOtp(verifyDto: VerifyDto): Promise<{
        status_code: number;
        message: string;
        data: any;
        meta: any;
    }>;
    findAll(filterDto: SellerFilterDto): Promise<{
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
    update(id: string, updateSellerDto: UpdateSellerDto, req: Request): Promise<{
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
    logout(sellerId: string): Promise<{
        status_code: number;
        message: string;
        data: any;
        meta: any;
    }>;
}
