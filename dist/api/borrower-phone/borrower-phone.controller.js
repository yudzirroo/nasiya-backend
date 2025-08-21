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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BorrowerPhoneController = void 0;
const common_1 = require("@nestjs/common");
const borrower_phone_service_1 = require("./borrower-phone.service");
const swagger_1 = require("@nestjs/swagger");
const auth_guard_1 = require("../../common/guard/auth.guard");
const create_borrower_phone_dto_1 = require("./dto/create-borrower-phone.dto");
const update_borrower_phone_dto_1 = require("./dto/update-borrower-phone.dto");
let BorrowerPhoneController = class BorrowerPhoneController {
    phoneOfDebtorService;
    constructor(phoneOfDebtorService) {
        this.phoneOfDebtorService = phoneOfDebtorService;
    }
    create(createPhoneOfDebtorDto) {
        return this.phoneOfDebtorService.create(createPhoneOfDebtorDto);
    }
    findAll(debtorId) {
        return this.phoneOfDebtorService.findAll(debtorId);
    }
    findOne(id) {
        return this.phoneOfDebtorService.findOne(id);
    }
    update(id, updatePhoneOfDebtorDto) {
        return this.phoneOfDebtorService.update(id, updatePhoneOfDebtorDto);
    }
    remove(id) {
        return this.phoneOfDebtorService.remove(id);
    }
};
exports.BorrowerPhoneController = BorrowerPhoneController;
__decorate([
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_borrower_phone_dto_1.CreatePhoneOfDebtorDto]),
    __metadata("design:returntype", void 0)
], BorrowerPhoneController.prototype, "create", null);
__decorate([
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    (0, common_1.Get)(),
    (0, swagger_1.ApiQuery)({
        name: 'debtorId',
        type: 'string',
        required: false,
    }),
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('debtorId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], BorrowerPhoneController.prototype, "findAll", null);
__decorate([
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], BorrowerPhoneController.prototype, "findOne", null);
__decorate([
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_borrower_phone_dto_1.UpdatePhoneOfDebtorDto]),
    __metadata("design:returntype", void 0)
], BorrowerPhoneController.prototype, "update", null);
__decorate([
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], BorrowerPhoneController.prototype, "remove", null);
exports.BorrowerPhoneController = BorrowerPhoneController = __decorate([
    (0, common_1.Controller)('phone-of-debtor'),
    __metadata("design:paramtypes", [borrower_phone_service_1.BorrowerPhoneService])
], BorrowerPhoneController);
//# sourceMappingURL=borrower-phone.controller.js.map