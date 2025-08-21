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
var PaymentReminderService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentReminderService = void 0;
const common_1 = require("@nestjs/common");
const schedule_1 = require("@nestjs/schedule");
const prisma_service_1 = require("../../common/prisma/prisma.service");
let PaymentReminderService = PaymentReminderService_1 = class PaymentReminderService {
    prisma;
    logger = new common_1.Logger(PaymentReminderService_1.name);
    constructor(prisma) {
        this.prisma = prisma;
    }
    async sendPaymentReminders() {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        const paymentsDueToday = await this.prisma.payment.findMany({
            where: {
                isActive: true,
                date: {
                    gte: today,
                    lt: tomorrow,
                },
            },
            include: {
                Debt: {
                    include: {
                        Seller: true,
                    },
                },
            },
        });
        if (!paymentsDueToday.length) {
            this.logger.log('Сегодня платежей нет');
            return;
        }
        for (const payment of paymentsDueToday) {
            const userId = payment.Debt.sellerId;
            const amount = payment.amount;
            const debtId = payment.Debt.id;
            this.logger.log(`🔔 Напоминание: Пользователь ${userId} должен оплатить ${amount} сум по долгу #${debtId} сегодня`);
        }
    }
};
exports.PaymentReminderService = PaymentReminderService;
__decorate([
    (0, schedule_1.Cron)(schedule_1.CronExpression.EVERY_DAY_AT_8AM),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], PaymentReminderService.prototype, "sendPaymentReminders", null);
exports.PaymentReminderService = PaymentReminderService = PaymentReminderService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], PaymentReminderService);
//# sourceMappingURL=payment-reminder.service.js.map