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
exports.AlertsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../common/prisma/prisma.service");
const responde_1 = require("../../infrastructure/responseCode/responde");
let AlertsService = class AlertsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createNotificationDto, userId) {
        try {
            const debtor = await this.prisma.debtor.findFirst({
                where: { id: createNotificationDto.debtorId },
            });
            if (!debtor)
                throw new common_1.BadRequestException('debtor not found');
            const notification = await this.prisma.notification.create({
                data: { ...createNotificationDto, isSended: true, sellerId: userId },
            });
            return (0, responde_1.successResponse)(notification, 'Notification created', 201);
        }
        catch (error) {
            throw new common_1.BadRequestException(`Error creating notification: ${error.message}`);
        }
    }
    async findAll(filter, debtorId, userId) {
        try {
            const { limit = 10, page = 1, search } = filter;
            const where = { sellerId: userId };
            if (search) {
                where.message = {
                    contains: search,
                    mode: 'insensitive',
                };
            }
            let notifications;
            if (debtorId) {
                notifications = await this.prisma.notification.findMany({
                    where: { ...where, debtorId },
                    skip: (page - 1) * limit,
                    take: limit,
                    orderBy: { createdAt: 'desc' },
                });
            }
            else {
                notifications = await this.prisma.debtor.findMany({
                    where: { sellerId: userId },
                    skip: (page - 1) * limit,
                    take: limit,
                    orderBy: { createdAt: 'desc' },
                    include: {
                        Notification: {
                            take: 1,
                            orderBy: { createdAt: 'desc' },
                        },
                        Phone: true
                    },
                });
            }
            const total = debtorId
                ? await this.prisma.notification.count({
                    where: { ...where, debtorId },
                })
                : await this.prisma.debtor.count({ where: { sellerId: userId } });
            return (0, responde_1.successResponse)(notifications, 'Notifications fetched', 200, {
                total,
                page,
                limit,
            });
        }
        catch (error) {
            throw new common_1.BadRequestException(`Error fetching notifications: ${error.message}`);
        }
    }
    async findOne(id) {
        try {
            const notification = await this.prisma.notification.findFirst({
                where: { id },
                include: { Debtor: true, Seller: true },
            });
            if (!notification)
                throw new common_1.BadRequestException('Notification not found');
            return (0, responde_1.successResponse)(notification, 'Notification fetched', 200);
        }
        catch (error) {
            throw new common_1.BadRequestException(`Error fetching notification: ${error.message}`);
        }
    }
    async update(id, updateNotificationDto, userId) {
        try {
            const notification = await this.prisma.notification.findFirst({
                where: { id },
            });
            if (!notification)
                throw new common_1.BadRequestException('notification not found');
            if (notification.sellerId !== userId)
                throw new common_1.ForbiddenException('Access denied');
            const updated = await this.prisma.notification.update({
                where: { id },
                data: { message: updateNotificationDto.message },
            });
            return (0, responde_1.successResponse)(updated, 'Notification updated', 200);
        }
        catch (error) {
            throw new common_1.BadRequestException(`Error updating notification: ${error.message}`);
        }
    }
    async remove(id, userId) {
        try {
            const notification = await this.prisma.notification.findFirst({
                where: { id },
            });
            if (!notification)
                throw new common_1.BadRequestException('notification not found');
            if (notification.sellerId !== userId)
                throw new common_1.ForbiddenException('Access denied');
            await this.prisma.notification.delete({ where: { id } });
            return (0, responde_1.successResponse)({}, 'Notification deleted', 200);
        }
        catch (error) {
            throw new common_1.BadRequestException(`Error deleting notification: ${error.message}`);
        }
    }
};
exports.AlertsService = AlertsService;
exports.AlertsService = AlertsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], AlertsService);
//# sourceMappingURL=alerts.service.js.map