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
exports.LoanPhotoService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../common/prisma/prisma.service");
const responde_1 = require("../../infrastructure/responseCode/responde");
let LoanPhotoService = class LoanPhotoService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createImgOfDebtDto) {
        try {
            const debt = await this.prisma.debt.findFirst({
                where: { id: createImgOfDebtDto.debtId },
            });
            if (!debt)
                throw new common_1.BadRequestException('debt not found');
            const created = await this.prisma.imgOfDebt.create({
                data: createImgOfDebtDto,
            });
            return (0, responde_1.successResponse)(created, 'Image of debt created', 201);
        }
        catch (error) {
            throw new common_1.BadRequestException(`Error creating image of debt: ${error.message}`);
        }
    }
    async findAll(debtId) {
        try {
            const images = await this.prisma.imgOfDebt.findMany({
                where: debtId ? { debtId } : {},
            });
            return (0, responde_1.successResponse)(images, 'images fetched', 200);
        }
        catch (error) {
            throw new common_1.BadRequestException(`Error fetching images: ${error.message}`);
        }
    }
    async findOne(id) {
        try {
            const img = await this.prisma.imgOfDebt.findFirst({ where: { id } });
            if (!img)
                throw new common_1.BadRequestException('image not found');
            return (0, responde_1.successResponse)(img, 'one image fetched', 200);
        }
        catch (error) {
            throw new common_1.BadRequestException(`Error fetching image: ${error.message}`);
        }
    }
    async update(id, updateImgOfDebtDto) {
        try {
            if (updateImgOfDebtDto.debtId) {
                const debt = await this.prisma.debt.findFirst({
                    where: { id: updateImgOfDebtDto.debtId },
                });
                if (!debt)
                    throw new common_1.BadRequestException('debt not found');
            }
            const img = await this.prisma.imgOfDebt.findFirst({ where: { id } });
            if (!img)
                throw new common_1.BadRequestException('image not found');
            const updated = await this.prisma.imgOfDebt.update({
                where: { id },
                data: updateImgOfDebtDto,
            });
            return (0, responde_1.successResponse)(updated, 'image of debt updated', 200);
        }
        catch (error) {
            throw new common_1.BadRequestException(`Error updating image of debt: ${error.message}`);
        }
    }
    async remove(id) {
        try {
            const img = await this.prisma.imgOfDebt.findFirst({ where: { id } });
            if (!img)
                throw new common_1.BadRequestException('image not found');
            await this.prisma.imgOfDebt.delete({ where: { id } });
            return (0, responde_1.successResponse)({}, 'image of debt deleted', 200);
        }
        catch (error) {
            throw new common_1.BadRequestException(`Error deleting image of debt: ${error.message}`);
        }
    }
};
exports.LoanPhotoService = LoanPhotoService;
exports.LoanPhotoService = LoanPhotoService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], LoanPhotoService);
//# sourceMappingURL=loan-photo.service.js.map