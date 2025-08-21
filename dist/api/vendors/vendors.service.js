"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VendorsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../common/prisma/prisma.service");
const otplib_1 = require("otplib");
const jwt_1 = require("@nestjs/jwt");
const mailer_service_1 = require("../../common/mailer/mailer.service");
const client_1 = require("@prisma/client");
const config_1 = require("../../config");
const bcrypt_1 = require("../../infrastructure/bcrypt");
const responde_1 = require("../../infrastructure/responseCode/responde");
otplib_1.totp.options = { digits: 5, step: 300 };
let VendorsService = class VendorsService {
    prisma;
    mailService;
    jwtService;
    constructor(prisma, mailService, jwtService) {
        this.prisma = prisma;
        this.mailService = mailService;
        this.jwtService = jwtService;
    }
    async me(id) {
        const me = await this.prisma.seller.findFirst({
            where: { id },
            include: {
                Debt: {
                    include: {
                        Payment: {
                            where: { isActive: true },
                            select: { amount: true },
                        },
                    },
                },
                Debtor: true,
            },
        });
        if (!me)
            throw new common_1.BadRequestException('seller not found');
        const overdueDebts = await this.prisma.debt.findMany({
            where: {
                Payment: {
                    some: {
                        isActive: true,
                        date: { lt: new Date() },
                    },
                },
            },
        });
        const totalDebt = me.Debt.reduce((acc, debt) => {
            const activePaymentsSum = debt.Payment.reduce((sum, payment) => sum + payment.amount, BigInt(0));
            return acc + activePaymentsSum;
        }, BigInt(0));
        return (0, responde_1.successResponse)({
            ...me,
            totalDebt,
            overdueDebts: overdueDebts.length,
            debtors: me.Debtor.length
        }, 'Seller profile fetched successfully', 200);
    }
    async create(createSellerDto) {
        try {
            const { email, login, phoneNumber, password } = createSellerDto;
            const existEmail = await this.prisma.seller.findFirst({
                where: { email },
            });
            const existLogin = await this.prisma.seller.findFirst({
                where: { login },
            });
            const existPhone = await this.prisma.seller.findFirst({
                where: { phoneNumber },
            });
            if (existEmail)
                throw new common_1.BadRequestException('Email already exists');
            if (existPhone)
                throw new common_1.BadRequestException('Phone number already exists');
            if (existLogin)
                throw new common_1.BadRequestException('Login already exists');
            const otp = otplib_1.totp.generate(email);
            await this.mailService.sendMail(email, 'Your One-Time Password', `Your OTP is: ${otp}`);
            const hashedPass = await bcrypt_1.BcryptEncryption.encrypt(password);
            await this.prisma.seller.create({
                data: { ...createSellerDto, password: hashedPass },
            });
            return (0, responde_1.successResponse)({}, 'Seller created and OTP sent', 201);
        }
        catch (error) {
            throw new common_1.BadRequestException(`Error creating seller: ${error.message}`);
        }
    }
    async sendOtp(email) {
        try {
            const seller = await this.prisma.seller.findFirst({ where: { email } });
            if (!seller)
                throw new common_1.BadRequestException('Seller not found');
            const otp = otplib_1.totp.generate(email);
            await this.mailService.sendMail(email, 'Your One-Time Password', `Your OTP is: ${otp}`);
            return (0, responde_1.successResponse)({}, 'OTP sent', 200);
        }
        catch (error) {
            throw new common_1.BadRequestException(`Error sending OTP: ${error.message}`);
        }
    }
    async login(loginDto) {
        try {
            const seller = await this.prisma.seller.findFirst({
                where: { login: loginDto.login },
            });
            if (!seller)
                throw new common_1.BadRequestException('Seller not found');
            if (seller.status === client_1.Status.PENDING)
                throw new common_1.BadRequestException('Seller not verified');
            const isMatch = await bcrypt_1.BcryptEncryption.compare(loginDto.password, seller.password);
            if (!isMatch)
                throw new common_1.BadRequestException('Wrong password');
            const payload = { id: seller.id };
            const accessToken = await this.jwtService.signAsync(payload);
            const refreshToken = await this.jwtService.signAsync(payload, {
                secret: config_1.config.JWT_REFRESH_SECRET,
                expiresIn: '7d',
            });
            await this.prisma.seller.update({
                where: { id: seller.id },
                data: { refreshToken: await bcrypt_1.BcryptEncryption.encrypt(refreshToken) },
            });
            return (0, responde_1.successResponse)({ accessToken, refreshToken }, 'Login successful', 200);
        }
        catch (error) {
            throw new common_1.BadRequestException(`Error logging in: ${error.message}`);
        }
    }
    async refreshToken(refreshToken) {
        try {
            const payload = this.jwtService.verify(refreshToken, {
                secret: config_1.config.JWT_REFRESH_SECRET,
            });
            const seller = await this.prisma.seller.findUnique({
                where: { id: payload.id },
            });
            if (!seller)
                throw new common_1.BadRequestException('Seller not found');
            const isValid = await bcrypt_1.BcryptEncryption.compare(refreshToken, seller.refreshToken || '');
            if (!isValid)
                throw new common_1.ForbiddenException('Invalid refresh token');
            const newAccessToken = await this.jwtService.signAsync({ id: seller.id });
            const newRefreshToken = await this.jwtService.signAsync({ id: seller.id }, {
                secret: config_1.config.JWT_REFRESH_SECRET,
                expiresIn: '7d',
            });
            await this.prisma.seller.update({
                where: { id: seller.id },
                data: { refreshToken: await bcrypt_1.BcryptEncryption.encrypt(newRefreshToken) },
            });
            return (0, responde_1.successResponse)({ newAccessToken, newRefreshToken }, 'Tokens refreshed', 200);
        }
        catch (error) {
            throw new common_1.ForbiddenException(`Error refreshing token: ${error.message}`);
        }
    }
    async verifyOtp(verifyDto) {
        try {
            const { email, otp } = verifyDto;
            const seller = await this.prisma.seller.findUnique({ where: { email } });
            if (!seller)
                throw new common_1.BadRequestException('Seller not found');
            const isValid = otplib_1.totp.verify({ secret: email, token: otp });
            if (!isValid)
                throw new common_1.BadRequestException('Wrong OTP');
            await this.prisma.seller.update({
                where: { email },
                data: { status: client_1.Status.ACTIVE },
            });
            return (0, responde_1.successResponse)({}, 'OTP verified successfully', 200);
        }
        catch (error) {
            throw new common_1.BadRequestException(`Error verifying OTP: ${error.message}`);
        }
    }
    async findAll(filterDto) {
        try {
            const { search, phoneNumber, page = 1, limit = 10, sortBy = 'createdAt', sortOrder = 'desc', } = filterDto;
            const where = {};
            if (search) {
                where.OR = [
                    { fullName: { contains: search, mode: 'insensitive' } },
                    { email: { contains: search, mode: 'insensitive' } },
                    { login: { contains: search, mode: 'insensitive' } },
                    { phoneNumber: { contains: search, mode: 'insensitive' } },
                ];
            }
            if (phoneNumber)
                where.phoneNumber = phoneNumber;
            const [data, total] = await this.prisma.$transaction([
                this.prisma.seller.findMany({
                    where,
                    orderBy: { [sortBy]: sortOrder },
                    skip: (page - 1) * limit,
                    take: limit,
                }),
                this.prisma.seller.count({ where }),
            ]);
            return (0, responde_1.successResponse)(data, 'Sellers fetched successfully', 200, {
                total,
                page,
                limit,
            });
        }
        catch (error) {
            throw new common_1.BadRequestException(`Error fetching sellers: ${error.message}`);
        }
    }
    async findOne(id) {
        try {
            const seller = await this.prisma.seller.findFirst({ where: { id } });
            if (!seller)
                throw new common_1.BadRequestException('Seller not found');
            return (0, responde_1.successResponse)(seller, 'Seller fetched', 200);
        }
        catch (error) {
            throw new common_1.BadRequestException(`Error fetching seller: ${error.message}`);
        }
    }
    async update(id, updateSellerDto, req) {
        try {
            const seller = await this.prisma.seller.findFirst({ where: { id } });
            if (!seller)
                throw new common_1.BadRequestException('Seller not found');
            const { email, login, phoneNumber, oldPassword, newPassword, ...rest } = updateSellerDto;
            const requester = req['user'];
            if (seller.id !== requester.id &&
                requester.role !== 'ADMIN' &&
                requester.role !== 'SUPER_ADMIN') {
                throw new common_1.ForbiddenException('Access denied');
            }
            if (email && email !== seller.email) {
                const existEmail = await this.prisma.seller.findFirst({
                    where: { email },
                });
                if (existEmail)
                    throw new common_1.BadRequestException('Email already exists');
            }
            if (login && login !== seller.login) {
                const existLogin = await this.prisma.seller.findFirst({
                    where: { login },
                });
                if (existLogin)
                    throw new common_1.BadRequestException('Login already exists');
            }
            if (phoneNumber && phoneNumber !== seller.phoneNumber) {
                const existPhone = await this.prisma.seller.findFirst({
                    where: { phoneNumber },
                });
                if (existPhone)
                    throw new common_1.BadRequestException('Phone number already exists');
            }
            const updateData = { ...rest };
            if (email)
                updateData.email = email;
            if (login)
                updateData.login = login;
            if (phoneNumber)
                updateData.phoneNumber = phoneNumber;
            if (oldPassword || newPassword) {
                if (!oldPassword || !newPassword)
                    throw new common_1.BadRequestException('Both oldPassword and newPassword are required');
                const isMatch = await bcrypt_1.BcryptEncryption.compare(oldPassword, seller.password);
                if (!isMatch)
                    throw new common_1.ForbiddenException('Old password is incorrect');
                updateData.password = await bcrypt_1.BcryptEncryption.encrypt(newPassword);
            }
            const updated = await this.prisma.seller.update({
                where: { id },
                data: updateData,
            });
            return (0, responde_1.successResponse)(updated, 'Seller updated successfully', 200);
        }
        catch (error) {
            throw new common_1.BadRequestException(`Error updating seller: ${error.message}`);
        }
    }
    async remove(id) {
        try {
            const seller = await this.prisma.seller.findFirst({ where: { id } });
            if (!seller)
                throw new common_1.BadRequestException('Seller not found');
            await this.prisma.seller.delete({ where: { id } });
            return (0, responde_1.successResponse)({}, `Seller with id ${id} deleted`, 200);
        }
        catch (error) {
            throw new common_1.BadRequestException(`Error deleting seller: ${error.message}`);
        }
    }
    async logout(sellerId) {
        try {
            await this.prisma.seller.update({
                where: { id: sellerId },
                data: { refreshToken: null },
            });
            return (0, responde_1.successResponse)({}, 'Logged out successfully', 200);
        }
        catch (error) {
            throw new common_1.BadRequestException(`Error logging out: ${error.message}`);
        }
    }
};
exports.VendorsService = VendorsService;
exports.VendorsService = VendorsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        mailer_service_1.MailService,
        jwt_1.JwtService])
], VendorsService);
//# sourceMappingURL=vendors.service.js.map