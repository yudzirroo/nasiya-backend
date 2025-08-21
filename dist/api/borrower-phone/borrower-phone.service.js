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
exports.BorrowerPhoneService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../common/prisma/prisma.service");
const responde_1 = require("../../infrastructure/responseCode/responde");
let BorrowerPhoneService = class BorrowerPhoneService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createPhoneOfDebtorDto) {
        try {
            const debtor = await this.prisma.debtor.findFirst({
                where: { id: createPhoneOfDebtorDto.debtorId },
            });
            if (!debtor)
                throw new common_1.BadRequestException('debtor not found');
            const created = await this.prisma.phoneOfDebtor.create({
                data: createPhoneOfDebtorDto,
            });
            return (0, responde_1.successResponse)(created, 'phone of debtor created', 201);
        }
        catch (error) {
            throw new common_1.BadRequestException(`Error creating phone of debtor: ${error.message}`);
        }
    }
    async findAll(debtorId) {
        try {
            const phones = await this.prisma.phoneOfDebtor.findMany({
                where: debtorId ? { debtorId } : {},
            });
            return (0, responde_1.successResponse)(phones, 'phones of debtor fetched', 200);
        }
        catch (error) {
            throw new common_1.BadRequestException(`Error fetching phones of debtor: ${error.message}`);
        }
    }
    async findOne(id) {
        try {
            const phone = await this.prisma.phoneOfDebtor.findFirst({ where: { id } });
            if (!phone)
                throw new common_1.BadRequestException('phone of debtor not found');
            return (0, responde_1.successResponse)(phone, 'one phone of debtor fetched', 200);
        }
        catch (error) {
            throw new common_1.BadRequestException(`Error fetching phone of debtor: ${error.message}`);
        }
    }
    async update(id, updatePhoneOfDebtorDto) {
        try {
            if (updatePhoneOfDebtorDto.debtorId) {
                const debtor = await this.prisma.debtor.findFirst({
                    where: { id: updatePhoneOfDebtorDto.debtorId },
                });
                if (!debtor)
                    throw new common_1.BadRequestException('debtor not found');
            }
            const phone = await this.prisma.phoneOfDebtor.findFirst({ where: { id } });
            if (!phone)
                throw new common_1.BadRequestException('phone of debtor not found');
            const updated = await this.prisma.phoneOfDebtor.update({
                where: { id },
                data: updatePhoneOfDebtorDto,
            });
            return (0, responde_1.successResponse)(updated, 'phone of debtor updated', 200);
        }
        catch (error) {
            throw new common_1.BadRequestException(`Error updating phone of debtor: ${error.message}`);
        }
    }
    async remove(id) {
        try {
            const phone = await this.prisma.phoneOfDebtor.findFirst({ where: { id } });
            if (!phone)
                throw new common_1.BadRequestException('phone of debtor not found');
            await this.prisma.phoneOfDebtor.delete({ where: { id } });
            return (0, responde_1.successResponse)({}, 'phone of debtor deleted', 200);
        }
        catch (error) {
            throw new common_1.BadRequestException(`Error deleting phone of debtor: ${error.message}`);
        }
    }
};
exports.BorrowerPhoneService = BorrowerPhoneService;
exports.BorrowerPhoneService = BorrowerPhoneService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], BorrowerPhoneService);
//# sourceMappingURL=borrower-phone.service.js.map