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
exports.BorrowersService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../common/prisma/prisma.service");
const responde_1 = require("../../infrastructure/responseCode/responde");
let BorrowersService = class BorrowersService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createDebtorDto, userId) {
        try {
            const user = await this.prisma.seller.findFirst({
                where: { id: userId },
            });
            if (!user)
                throw new common_1.BadRequestException('user not found');
            const debtor = await this.prisma.debtor.create({
                data: { ...createDebtorDto, sellerId: userId },
            });
            return (0, responde_1.successResponse)(debtor, 'Debtor created', 201);
        }
        catch (error) {
            throw new common_1.BadRequestException(`Error creating debtor: ${error.message}`);
        }
    }
    async findAll(filter, userId) {
        const { search, page = 1, limit = 10, sortBy, sortOrder } = filter;
        const sortField = sortBy ?? 'createdAt';
        const direction = sortOrder ?? 'desc';
        const where = { sellerId: userId };
        if (search) {
            where.OR = [
                { name: { contains: search, mode: 'insensitive' } },
                { address: { contains: search, mode: 'insensitive' } },
            ];
        }
        try {
            const debtors = await this.prisma.debtor.findMany({
                where,
                skip: (page - 1) * limit,
                take: limit,
                orderBy: {
                    [sortField]: direction,
                },
                include: {
                    Debt: {
                        include: {
                            Payment: { where: { isActive: true }, select: { amount: true } },
                        },
                    },
                    Seller: true,
                    Phone: true,
                },
            });
            const enriched = debtors.map((debtor) => {
                const totalDebt = debtor.Debt.reduce((acc, debt) => {
                    const activePaymentsSum = debt.Payment.reduce((sum, payment) => sum + payment.amount, BigInt(0));
                    return acc + activePaymentsSum;
                }, BigInt(0));
                return { ...debtor, totalDebt };
            });
            const total = await this.prisma.debtor.count({ where });
            return (0, responde_1.successResponse)(enriched, 'Debtors retrieved successfully', 200, {
                total,
                page,
                limit,
            });
        }
        catch (error) {
            throw new common_1.BadRequestException(`Error fetching debtors: ${error.message}`);
        }
    }
    async findOne(id) {
        try {
            const debtor = await this.prisma.debtor.findFirst({
                where: { id },
                include: {
                    Debt: {
                        include: {
                            Payment: { where: { isActive: true }, orderBy: { date: 'asc' } },
                        },
                    },
                    ImgOfDebtor: true,
                    Phone: true,
                    Seller: true,
                },
            });
            if (!debtor)
                throw new common_1.BadRequestException('debtor not found');
            const enrichedDebts = debtor.Debt.map((debt) => ({
                ...debt,
                totalPayments: debt.Payment.reduce((acc, payment) => acc + payment.amount, BigInt(0)),
            }));
            const totalAmount = enrichedDebts.reduce((acc, debt) => acc + debt.totalPayments, BigInt(0));
            return (0, responde_1.successResponse)({ ...debtor, Debt: enrichedDebts, totalAmount }, 'debtor fetched successfully', 200);
        }
        catch (error) {
            throw new common_1.BadRequestException(`Error fetching debtor: ${error.message}`);
        }
    }
    async update(id, updateDebtorDto, user) {
        try {
            const debtor = await this.prisma.debtor.findFirst({ where: { id } });
            if (!debtor)
                throw new common_1.BadRequestException('debtor not found');
            if (debtor.sellerId !== user.id &&
                user.role !== 'ADMIN' &&
                user.role !== 'SUPER_ADMIN') {
                throw new common_1.ForbiddenException('Access denied');
            }
            const updated = await this.prisma.debtor.update({
                where: { id },
                data: updateDebtorDto,
            });
            return (0, responde_1.successResponse)(updated, 'Debtor updated', 200);
        }
        catch (error) {
            throw new common_1.BadRequestException(`Error updating debtor: ${error.message}`);
        }
    }
    async remove(id, user) {
        try {
            const debtor = await this.prisma.debtor.findFirst({ where: { id } });
            if (!debtor)
                throw new common_1.BadRequestException('Debtor not found');
            if (debtor.sellerId !== user.id &&
                user.role !== 'ADMIN' &&
                user.role !== 'SUPER_ADMIN') {
                throw new common_1.ForbiddenException('Access denied');
            }
            await this.prisma.debtor.delete({ where: { id } });
            return (0, responde_1.successResponse)({}, 'Debtor deleted', 200);
        }
        catch (error) {
            throw new common_1.BadRequestException(`Error deleting debtor: ${error.message}`);
        }
    }
};
exports.BorrowersService = BorrowersService;
exports.BorrowersService = BorrowersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], BorrowersService);
//# sourceMappingURL=borrowers.service.js.map