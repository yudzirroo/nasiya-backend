import { PrismaService } from 'src/common/prisma/prisma.service';
export declare class PaymentReminderService {
    private readonly prisma;
    private readonly logger;
    constructor(prisma: PrismaService);
    sendPaymentReminders(): Promise<void>;
}
