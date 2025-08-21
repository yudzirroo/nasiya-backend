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
exports.ExampleService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../common/prisma/prisma.service");
const responde_1 = require("../../infrastructure/responseCode/responde");
let ExampleService = class ExampleService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createSampleDto, userId) {
        try {
            const seller = await this.prisma.seller.findFirst({ where: { id: userId } });
            if (!seller)
                throw new common_1.BadRequestException('seller not found');
            const sample = await this.prisma.sample.create({
                data: { ...createSampleDto, sellerId: userId },
            });
            return (0, responde_1.successResponse)(sample, 'Sample created', 201);
        }
        catch (error) {
            throw new common_1.BadRequestException(`Error creating sample: ${error.message}`);
        }
    }
    async findAll(filter, userId) {
        try {
            const { search, status, page = 1, limit = 10, sortBy, sortOrder } = filter;
            const sortField = sortBy ?? 'createdAt';
            const direction = sortOrder ?? 'desc';
            const where = { sellerId: userId };
            if (search) {
                where.text = { contains: search, mode: 'insensitive' };
            }
            if (typeof status === 'boolean') {
                where.status = status;
            }
            const samples = await this.prisma.sample.findMany({
                where,
                skip: (page - 1) * limit,
                take: limit,
                orderBy: {
                    [sortField]: direction,
                },
            });
            const total = await this.prisma.sample.count({ where });
            return (0, responde_1.successResponse)(samples, 'Samples fetched', 200, {
                total,
                page,
                limit,
            });
        }
        catch (error) {
            throw new common_1.BadRequestException(`Error fetching samples: ${error.message}`);
        }
    }
    async findOne(id) {
        try {
            const sample = await this.prisma.sample.findFirst({ where: { id } });
            if (!sample)
                throw new common_1.BadRequestException('Sample not found');
            return (0, responde_1.successResponse)(sample, 'Sample fetched', 200);
        }
        catch (error) {
            throw new common_1.BadRequestException(`Error fetching sample: ${error.message}`);
        }
    }
    async update(id, updateSampleDto, user) {
        try {
            const sample = await this.prisma.sample.findFirst({ where: { id } });
            if (!sample)
                throw new common_1.BadRequestException('Sample not found');
            if (sample.sellerId !== user.id &&
                user.role !== 'ADMIN' &&
                user.role !== 'SUPER_ADMIN') {
                throw new common_1.ForbiddenException('Access denied');
            }
            const updated = await this.prisma.sample.update({
                where: { id },
                data: updateSampleDto,
            });
            return (0, responde_1.successResponse)(updated, 'Sample updated', 200);
        }
        catch (error) {
            throw new common_1.BadRequestException(`Error updating sample: ${error.message}`);
        }
    }
    async remove(id, user) {
        try {
            const sample = await this.prisma.sample.findFirst({ where: { id } });
            if (!sample)
                throw new common_1.BadRequestException('Sample not found');
            if (sample.sellerId !== user.id &&
                user.role !== 'ADMIN' &&
                user.role !== 'SUPER_ADMIN') {
                throw new common_1.ForbiddenException('Access denied');
            }
            await this.prisma.sample.delete({ where: { id } });
            return (0, responde_1.successResponse)({}, 'Sample deleted', 200);
        }
        catch (error) {
            throw new common_1.BadRequestException(`Error deleting sample: ${error.message}`);
        }
    }
};
exports.ExampleService = ExampleService;
exports.ExampleService = ExampleService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ExampleService);
//# sourceMappingURL=example.service.js.map