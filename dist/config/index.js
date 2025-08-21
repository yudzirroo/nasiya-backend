"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.config = void 0;
const common_1 = require("@nestjs/common");
const dotenv = require("dotenv");
dotenv.config();
const requiredVariables = ['SENDMAIL_EMAIL', 'SENDMAIL_PASSWORD', 'JWT_ACCESS_SECRET', 'JWT_REFRESH_SECRET'];
const missingVariables = requiredVariables.filter((variable) => {
    const value = process.env[variable];
    return !value || value.trim() === '';
});
if (missingVariables.length > 0) {
    common_1.Logger.error(`Missing or empty required environment variables: ${missingVariables.join(', ')}`);
    process.exit(1);
}
exports.config = {
    SENDMAIL_EMAIL: process.env.SENDMAIL_EMAIL,
    SENDMAIL_PASSWORD: process.env.SENDMAIL_PASSWORD,
    JWT_ACCESS_SECRET: process.env.JWT_ACCESS_SECRET,
    JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET
};
//# sourceMappingURL=index.js.map