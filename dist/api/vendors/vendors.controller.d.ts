import { VendorsService } from './vendors.service';
import { LoginDto } from '../admin/dto/admin-login.dto';
import { VerifyDto } from '../admin/dto/verify-otp.dto';
import { Request } from 'express';
import { CreateSellerDto } from './dto/create-vendors.dto';
import { SellerFilterDto } from './dto/vendors-filter.dto';
import { UpdateSellerDto } from './dto/update-vendors.dto';
export declare class VendorsController {
    private readonly sellerService;
    constructor(sellerService: VendorsService);
    me(req: Request): Promise<{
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
    sendOtp(sendOtpDto: {
        email: string;
    }): Promise<{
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
    refreshTokens(data: {
        refreshToken: string;
    }): Promise<{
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
    logout(req: Request): Promise<{
        status_code: number;
        message: string;
        data: any;
        meta: any;
    }>;
}
