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
exports.BorrowerPhotoService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../common/prisma/prisma.service");
const responde_1 = require("../../infrastructure/responseCode/responde");
let BorrowerPhotoService = class BorrowerPhotoService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createImgOfDebtorDto) {
        try {
            const debtor = await this.prisma.debtor.findFirst({
                where: { id: createImgOfDebtorDto.debtorId },
            });
            if (!debtor)
                throw new common_1.BadRequestException('debtor not found');
            const created = await this.prisma.imgOfDebtor.create({
                data: createImgOfDebtorDto,
            });
            return (0, responde_1.successResponse)(created, 'Image of debtor created', 201);
        }
        catch (error) {
            throw new common_1.BadRequestException(`Error creating image of debtor: ${error.message}`);
        }
    }
    async findAll(debtorId) {
        try {
            const images = await this.prisma.imgOfDebtor.findMany({
                where: debtorId ? { debtorId } : {},
            });
            return (0, responde_1.successResponse)(images, 'images of debtor fetched', 200);
        }
        catch (error) {
            throw new common_1.BadRequestException(`Error fetching images of debtor: ${error.message}`);
        }
    }
    async findOne(id) {
        try {
            const img = await this.prisma.imgOfDebtor.findFirst({ where: { id } });
            if (!img)
                throw new common_1.BadRequestException('image of debtor not found');
            return (0, responde_1.successResponse)(img, 'one image of debtor fetched', 200);
        }
        catch (error) {
            throw new common_1.BadRequestException(`Error fetching image of debtor: ${error.message}`);
        }
    }
    async update(id, updateImgOfDebtorDto) {
        try {
            if (updateImgOfDebtorDto.debtorId) {
                const debtor = await this.prisma.debtor.findFirst({
                    where: { id: updateImgOfDebtorDto.debtorId },
                });
                if (!debtor)
                    throw new common_1.BadRequestException('debtor not found');
            }
            const img = await this.prisma.imgOfDebtor.findFirst({ where: { id } });
            if (!img)
                throw new common_1.BadRequestException('image of debtor not found');
            const updated = await this.prisma.imgOfDebtor.update({
                where: { id },
                data: updateImgOfDebtorDto,
            });
            return (0, responde_1.successResponse)(updated, 'image of debtor updated', 200);
        }
        catch (error) {
            throw new common_1.BadRequestException(`Error updating image of debtor: ${error.message}`);
        }
    }
    async remove(id) {
        try {
            const img = await this.prisma.imgOfDebtor.findFirst({ where: { id } });
            if (!img)
                throw new common_1.BadRequestException('image of debtor not found');
            await this.prisma.imgOfDebtor.delete({ where: { id } });
            return (0, responde_1.successResponse)({}, 'image of debtor deleted', 200);
        }
        catch (error) {
            throw new common_1.BadRequestException(`Error deleting image of debtor: ${error.message}`);
        }
    }
};
exports.BorrowerPhotoService = BorrowerPhotoService;
exports.BorrowerPhotoService = BorrowerPhotoService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], BorrowerPhotoService);
//# sourceMappingURL=borrower-photo.service.js.map