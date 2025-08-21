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
exports.BorrowersController = void 0;
const common_1 = require("@nestjs/common");
const borrowers_service_1 = require("./borrowers.service");
const create_debtor_dto_1 = require("./dto/create-debtor.dto");
const update_debtor_dto_1 = require("./dto/update-debtor.dto");
const auth_guard_1 = require("../../common/guard/auth.guard");
const swagger_1 = require("@nestjs/swagger");
const debtor_filter_dto_1 = require("./dto/debtor-filter.dto");
let BorrowersController = class BorrowersController {
    debtorService;
    constructor(debtorService) {
        this.debtorService = debtorService;
    }
    create(createDebtorDto, req) {
        const userId = req['user'].id;
        return this.debtorService.create(createDebtorDto, userId);
    }
    findAll(filter, req) {
        const userId = req['user'].id;
        return this.debtorService.findAll(filter, userId);
    }
    findOne(id) {
        return this.debtorService.findOne(id);
    }
    update(id, updateDebtorDto, req) {
        const user = req['user'];
        return this.debtorService.update(id, updateDebtorDto, user);
    }
    remove(id, req) {
        const user = req['user'];
        return this.debtorService.remove(id, user);
    }
};
exports.BorrowersController = BorrowersController;
__decorate([
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_debtor_dto_1.CreateDebtorDto, Object]),
    __metadata("design:returntype", void 0)
], BorrowersController.prototype, "create", null);
__decorate([
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    (0, common_1.Get)(),
    (0, swagger_1.ApiQuery)({ name: 'search', required: false, type: String }),
    (0, swagger_1.ApiQuery)({ name: 'page', required: false, type: Number, example: 1 }),
    (0, swagger_1.ApiQuery)({ name: 'limit', required: false, type: Number, example: 10 }),
    (0, swagger_1.ApiQuery)({ name: 'sortBy', required: false, enum: ['createdAt', 'name'], example: 'createdAt' }),
    (0, swagger_1.ApiQuery)({ name: 'sortOrder', required: false, enum: ['asc', 'desc'], example: 'desc' }),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [debtor_filter_dto_1.DebtorFilterDto, Object]),
    __metadata("design:returntype", void 0)
], BorrowersController.prototype, "findAll", null);
__decorate([
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], BorrowersController.prototype, "findOne", null);
__decorate([
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_debtor_dto_1.UpdateDebtorDto, Object]),
    __metadata("design:returntype", void 0)
], BorrowersController.prototype, "update", null);
__decorate([
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], BorrowersController.prototype, "remove", null);
exports.BorrowersController = BorrowersController = __decorate([
    (0, common_1.Controller)('borrowers'),
    __metadata("design:paramtypes", [borrowers_service_1.BorrowersService])
], BorrowersController);
//# sourceMappingURL=borrowers.controller.js.map