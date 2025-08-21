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
exports.LoanPhotoController = void 0;
const common_1 = require("@nestjs/common");
const loan_photo_service_1 = require("./loan-photo.service");
const swagger_1 = require("@nestjs/swagger");
const auth_guard_1 = require("../../common/guard/auth.guard");
const create_loan_photo_dto_1 = require("./dto/create-loan-photo.dto");
const update_loan_photo_dto_1 = require("./dto/update-loan-photo.dto");
let LoanPhotoController = class LoanPhotoController {
    imgOfDebtService;
    constructor(imgOfDebtService) {
        this.imgOfDebtService = imgOfDebtService;
    }
    create(createImgOfDebtDto) {
        return this.imgOfDebtService.create(createImgOfDebtDto);
    }
    findAll(debtId) {
        return this.imgOfDebtService.findAll(debtId);
    }
    findOne(id) {
        return this.imgOfDebtService.findOne(id);
    }
    update(id, updateImgOfDebtDto) {
        return this.imgOfDebtService.update(id, updateImgOfDebtDto);
    }
    remove(id) {
        return this.imgOfDebtService.remove(id);
    }
};
exports.LoanPhotoController = LoanPhotoController;
__decorate([
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_loan_photo_dto_1.CreateImgOfDebtDto]),
    __metadata("design:returntype", void 0)
], LoanPhotoController.prototype, "create", null);
__decorate([
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    (0, common_1.Get)(),
    (0, swagger_1.ApiQuery)({
        name: 'debtId',
        type: 'string',
        required: false,
    }),
    __param(0, (0, common_1.Query)('debtId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], LoanPhotoController.prototype, "findAll", null);
__decorate([
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], LoanPhotoController.prototype, "findOne", null);
__decorate([
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_loan_photo_dto_1.UpdateImgOfDebtDto]),
    __metadata("design:returntype", void 0)
], LoanPhotoController.prototype, "update", null);
__decorate([
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], LoanPhotoController.prototype, "remove", null);
exports.LoanPhotoController = LoanPhotoController = __decorate([
    (0, common_1.Controller)('img-of-debt'),
    __metadata("design:paramtypes", [loan_photo_service_1.LoanPhotoService])
], LoanPhotoController);
//# sourceMappingURL=loan-photo.controller.js.map