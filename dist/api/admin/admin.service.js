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
exports.AdminService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../common/prisma/prisma.service");
const otplib_1 = require("otplib");
const client_1 = require("@prisma/client");
const mailer_service_1 = require("../../common/mailer/mailer.service");
const jwt_1 = require("@nestjs/jwt");
const config_1 = require("../../config");
const bcrypt_1 = require("../../infrastructure/bcrypt");
const responde_1 = require("../../infrastructure/responseCode/responde");
otplib_1.totp.options = {
    digits: 5,
    step: 300,
};
let AdminService = class AdminService {
    prisma;
    mailService;
    jwtService;
    constructor(prisma, mailService, jwtService) {
        this.prisma = prisma;
        this.mailService = mailService;
        this.jwtService = jwtService;
    }
    async createSuper(createAdminDto) {
        const { email, login, password } = createAdminDto;
        const existEmail = await this.prisma.admin.findFirst({ where: { email } });
        const existLogin = await this.prisma.admin.findFirst({ where: { login } });
        if (existEmail)
            throw new common_1.BadRequestException('Email already exists');
        if (existLogin)
            throw new common_1.BadRequestException('Login already exists');
        const hashedPass = await bcrypt_1.BcryptEncryption.encrypt(password);
        try {
            await this.prisma.admin.create({
                data: {
                    ...createAdminDto,
                    password: hashedPass,
                    role: 'SUPER_ADMIN',
                    status: client_1.Status.ACTIVE,
                },
            });
        }
        catch (error) {
            throw new common_1.BadRequestException(`Error on creating Super admin: ${error}`);
        }
        return (0, responde_1.successResponse)({}, 'Super admin created successfully', 201);
    }
    async create(createAdminDto) {
        const { email, login, password } = createAdminDto;
        const existEmail = await this.prisma.admin.findFirst({ where: { email } });
        const existLogin = await this.prisma.admin.findFirst({ where: { login } });
        if (existEmail)
            throw new common_1.BadRequestException('Email already exists');
        if (existLogin)
            throw new common_1.BadRequestException('Login already exists');
        const otp = otplib_1.totp.generate(email);
        try {
            await this.mailService.sendMail(email, 'Your One-Time Password', `Your OTP is: ${otp}`);
        }
        catch (error) {
            throw new common_1.BadRequestException(`Failed to send OTP: ${error.message}`);
        }
        const hashedPass = await bcrypt_1.BcryptEncryption.encrypt(password);
        try {
            await this.prisma.admin.create({
                data: {
                    ...createAdminDto,
                    password: hashedPass,
                    role: 'ADMIN',
                    status: client_1.Status.PENDING,
                },
            });
        }
        catch (error) {
            throw new common_1.BadRequestException(`Error on creating admin: ${error}`);
        }
        return (0, responde_1.successResponse)({}, 'Admin created and OTP sent', 201);
    }
    async verifyOtp(verifyDto) {
        const { email, otp } = verifyDto;
        const admin = await this.prisma.admin.findUnique({ where: { email } });
        if (!admin) {
            throw new common_1.BadRequestException('Admin not found');
        }
        const isValid = otplib_1.totp.verify({ secret: email, token: otp });
        if (!isValid) {
            throw new common_1.BadRequestException('Wrong OTP');
        }
        try {
            await this.prisma.admin.update({
                where: { email },
                data: { status: client_1.Status.ACTIVE },
            });
        }
        catch (error) {
            throw new common_1.BadRequestException(`Error on updating admin status: ${error}`);
        }
        return {
            status_code: 200,
            message: 'OTP verified successfully',
        };
    }
    async sendOtp(email) {
        const existEmail = await this.prisma.admin.findFirst({ where: { email } });
        if (!existEmail)
            throw new common_1.BadRequestException('admin not found');
        const otp = otplib_1.totp.generate(email);
        try {
            await this.mailService.sendMail(email, 'Your One-Time Password', `Your OTP is: ${otp}`);
        }
        catch (error) {
            throw new common_1.BadRequestException(`Failed to send OTP: ${error.message}`);
        }
        return (0, responde_1.successResponse)({}, 'OTP sent', 200);
    }
    async login(loginDto) {
        const admin = await this.prisma.admin.findFirst({
            where: { login: loginDto.login },
        });
        if (!admin)
            throw new common_1.BadRequestException('admin not found');
        if (admin.status === client_1.Status.PENDING)
            throw new common_1.BadRequestException('admin not verified');
        const isMatch = await bcrypt_1.BcryptEncryption.compare(loginDto.password, admin.password);
        if (!isMatch)
            throw new common_1.BadRequestException('wrong password');
        const payload = { id: admin.id, role: admin.role };
        const accessToken = await this.jwtService.signAsync(payload);
        const refreshToken = await this.jwtService.signAsync(payload, {
            secret: config_1.config.JWT_REFRESH_SECRET,
            expiresIn: '7d',
        });
        const hashedRefreshToken = await bcrypt_1.BcryptEncryption.encrypt(refreshToken);
        try {
            await this.prisma.admin.update({
                where: { id: admin.id },
                data: { refreshToken: hashedRefreshToken },
            });
        }
        catch (error) {
            throw new common_1.BadRequestException(`Error on updating refresh token on admin: ${error}`);
        }
        return (0, responde_1.successResponse)({
            accessToken,
            refreshToken,
        }, 'login successful', 200);
    }
    async findAll(filter) {
        const { search, status, role, page = 1, limit = 10, sortBy = 'createdAt', sortOrder = 'desc', } = filter;
        const where = {
            ...(search && {
                OR: [
                    { email: { contains: search, mode: 'insensitive' } },
                    { login: { contains: search, mode: 'insensitive' } },
                ],
            }),
            ...(status && { status }),
            ...(role && { role }),
        };
        try {
            const [data, total] = await this.prisma.$transaction([
                this.prisma.admin.findMany({
                    where,
                    orderBy: { [sortBy]: sortOrder },
                    skip: (page - 1) * limit,
                    take: limit,
                }),
                this.prisma.admin.count({ where }),
            ]);
            return (0, responde_1.successResponse)(data, 'success', 200, {
                total,
                page,
                limit,
            });
        }
        catch (error) {
            throw new common_1.BadRequestException(`Error on fetching admins: ${error}`);
        }
    }
    async findOne(id) {
        const data = await this.prisma.admin.findFirst({ where: { id } });
        if (!data)
            throw new common_1.BadRequestException('Admin not found');
        return (0, responde_1.successResponse)(data, 'success', 200);
    }
    async update(id, updateAdminDto, req) {
        const { email, login, oldPassword, newPassword } = updateAdminDto;
        const admin = await this.prisma.admin.findFirst({ where: { id } });
        if (!admin)
            throw new common_1.BadRequestException('Admin not found');
        const requester = req['user'];
        if (admin.id !== requester.id && requester.role !== 'SUPER_ADMIN') {
            throw new common_1.ForbiddenException('Access denied');
        }
        if (email && email !== admin.email) {
            const existEmail = await this.prisma.admin.findFirst({
                where: { email },
            });
            if (existEmail)
                throw new common_1.BadRequestException('Email already exists');
        }
        if (login && login !== admin.login) {
            const existLogin = await this.prisma.admin.findFirst({
                where: { login },
            });
            if (existLogin)
                throw new common_1.BadRequestException('Login already exists');
        }
        let updateData = {};
        if (email)
            updateData.email = email;
        if (login)
            updateData.login = login;
        if (oldPassword || newPassword) {
            if (!oldPassword || !newPassword) {
                throw new common_1.BadRequestException('Both oldPassword and newPassword are required');
            }
            const isMatch = await bcrypt_1.BcryptEncryption.compare(oldPassword, admin.password);
            if (!isMatch)
                throw new common_1.ForbiddenException('Old password is incorrect');
            updateData.password = await bcrypt_1.BcryptEncryption.encrypt(newPassword);
        }
        let updated;
        try {
            updated = await this.prisma.admin.update({
                where: { id },
                data: updateData,
            });
        }
        catch (error) {
            throw new common_1.BadRequestException(`Error on updating admin: ${error}`);
        }
        return (0, responde_1.successResponse)(updated, 'Admin updated', 200);
    }
    async remove(id) {
        const admin = await this.prisma.admin.findFirst({ where: { id } });
        if (!admin)
            throw new common_1.BadRequestException('Admin not found');
        try {
            await this.prisma.admin.delete({ where: { id } });
        }
        catch (error) {
            throw new common_1.BadRequestException(`Error on deleting admin: ${error}`);
        }
        return (0, responde_1.successResponse)({}, 'Admin with id ${id} deleted', 200);
    }
    async refreshToken(refreshToken) {
        const payload = this.jwtService.verify(refreshToken, {
            secret: config_1.config.JWT_REFRESH_SECRET,
        });
        const admin = await this.prisma.admin.findUnique({
            where: { id: payload.id },
        });
        if (!admin)
            throw new common_1.BadRequestException('admin not found');
        const isValid = await bcrypt_1.BcryptEncryption.compare(refreshToken, admin.refreshToken || '');
        if (!isValid)
            throw new common_1.ForbiddenException('Invalid refresh token');
        const newAccessToken = await this.jwtService.signAsync({
            id: admin.id,
            role: admin.role,
        });
        const newRefreshToken = await this.jwtService.signAsync({ id: admin.id, role: admin.role }, {
            expiresIn: '7d',
            secret: config_1.config.JWT_REFRESH_SECRET,
        });
        try {
            await this.prisma.admin.update({
                where: { id: admin.id },
                data: {
                    refreshToken: await bcrypt_1.BcryptEncryption.encrypt(newRefreshToken),
                },
            });
        }
        catch (error) {
            throw new common_1.BadRequestException(`Error on updating admin refresh token: ${error}`);
        }
        return (0, responde_1.successResponse)({
            accessToken: newAccessToken,
            refreshToken: newRefreshToken,
        }, 'success', 200);
    }
    async logout(adminId) {
        try {
            await this.prisma.admin.update({
                where: { id: adminId },
                data: {
                    refreshToken: null,
                },
            });
        }
        catch (error) {
            throw new common_1.BadRequestException(`Error on logout admin: ${error}`);
        }
        return (0, responde_1.successResponse)({}, 'Logged out successfully', 200);
    }
};
exports.AdminService = AdminService;
exports.AdminService = AdminService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        mailer_service_1.MailService,
        jwt_1.JwtService])
], AdminService);
//# sourceMappingURL=admin.service.js.map