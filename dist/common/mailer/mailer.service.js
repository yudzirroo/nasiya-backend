"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MailService = void 0;
const common_1 = require("@nestjs/common");
const nodemailer = require("nodemailer");
const config_1 = require("../../config");
let MailService = class MailService {
    transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: config_1.config.SENDMAIL_EMAIL,
            pass: config_1.config.SENDMAIL_PASSWORD,
        },
    });
    async sendMail(to, subject, text) {
        const info = await this.transporter.sendMail({
            from: config_1.config.SENDMAIL_EMAIL,
            to,
            subject,
            text,
        });
        return info;
    }
};
exports.MailService = MailService;
exports.MailService = MailService = __decorate([
    (0, common_1.Injectable)()
], MailService);
//# sourceMappingURL=mailer.service.js.map