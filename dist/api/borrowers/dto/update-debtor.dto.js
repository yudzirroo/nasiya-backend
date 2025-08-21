"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateDebtorDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const create_debtor_dto_1 = require("./create-debtor.dto");
class UpdateDebtorDto extends (0, swagger_1.PartialType)(create_debtor_dto_1.CreateDebtorDto) {
}
exports.UpdateDebtorDto = UpdateDebtorDto;
//# sourceMappingURL=update-debtor.dto.js.map