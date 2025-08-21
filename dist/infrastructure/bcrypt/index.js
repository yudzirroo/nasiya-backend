"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BcryptEncryption = void 0;
const common_1 = require("@nestjs/common");
const bcrypt = require("bcrypt");
class BcryptEncryption {
    static async encrypt(password) {
        try {
            return await bcrypt.hash(password, 10);
        }
        catch (error) {
            throw new common_1.BadRequestException(`Error on encrypt: ${error}`);
        }
    }
    static async compare(password, hash) {
        try {
            return await bcrypt.compare(password, hash);
        }
        catch (error) {
            throw new common_1.BadRequestException(`Error on decrypt: ${error}`);
        }
    }
}
exports.BcryptEncryption = BcryptEncryption;
//# sourceMappingURL=index.js.map