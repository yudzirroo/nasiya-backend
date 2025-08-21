"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const prisma_module_1 = require("../common/prisma/prisma.module");
const admin_module_1 = require("./admin/admin.module");
const mailer_module_1 = require("../common/mailer/mailer.module");
const jwt_1 = require("@nestjs/jwt");
const config_1 = require("../config");
const vendors_module_1 = require("./vendors/vendors.module");
const example_module_1 = require("./example/example.module");
const borrowers_module_1 = require("./borrowers/borrowers.module");
const alerts_module_1 = require("./alerts/alerts.module");
const loans_module_1 = require("./loans/loans.module");
const schedule_1 = require("@nestjs/schedule");
const payment_reminder_module_1 = require("../infrastructure/payment-reminder/payment-reminder.module");
const loan_photo_module_1 = require("./loan-photo/loan-photo.module");
const borrower_photo_module_1 = require("./borrower-photo/borrower-photo.module");
const borrower_phone_module_1 = require("./borrower-phone/borrower-phone.module");
const serve_static_1 = require("@nestjs/serve-static");
const path_1 = require("path");
const upload_module_1 = require("../infrastructure/upload/upload.module");
const config_2 = require("@nestjs/config");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_2.ConfigModule.forRoot({ isGlobal: true, envFilePath: '.env' }),
            schedule_1.ScheduleModule.forRoot(),
            prisma_module_1.PrismaModule,
            admin_module_1.AdminModule,
            mailer_module_1.MailModule,
            jwt_1.JwtModule.register({
                global: true,
                secret: config_1.config.JWT_ACCESS_SECRET,
                signOptions: { expiresIn: '15m' },
            }),
            vendors_module_1.VendorsModule,
            example_module_1.ExampleModule,
            borrowers_module_1.BorrowersModule,
            alerts_module_1.AlertsModule,
            loans_module_1.LoansModule,
            payment_reminder_module_1.PaymentReminderModule,
            loan_photo_module_1.LoanPhotoModule,
            borrower_photo_module_1.BorrowerPhotoModule,
            borrower_phone_module_1.BorrowerPhoneModule,
            serve_static_1.ServeStaticModule.forRoot({
                rootPath: (0, path_1.join)(__dirname, '..', '..', '..', 'uploads'),
                serveRoot: '/uploads',
            }),
            upload_module_1.UploadModule,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map