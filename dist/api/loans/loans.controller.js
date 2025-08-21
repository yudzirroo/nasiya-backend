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
exports.LoansController = void 0;
const common_1 = require("@nestjs/common");
const loans_service_1 = require("./loans.service");
const create_debt_dto_1 = require("./dto/create-debt.dto");
const update_debt_dto_1 = require("./dto/update-debt.dto");
const auth_guard_1 = require("../../common/guard/auth.guard");
const swagger_1 = require("@nestjs/swagger");
const debt_filter_dto_1 = require("./dto/debt-filter.dto");
const debt_date_dto_1 = require("./dto/debt-date.dto");
let LoansController = class LoansController {
    debtService;
    constructor(debtService) {
        this.debtService = debtService;
    }
    pay(req) {
        const sellerId = req['user'].id;
        return this.debtService.paymentsHistory(sellerId);
    }
    create(createDebtDto, req) {
        const userId = req['user'].id;
        return this.debtService.create(createDebtDto, userId);
    }
    oneMonthPay(data) {
        return this.debtService.oneMonthPay(data.debtId);
    }
    anyQuantityPay(data) {
        return this.debtService.anyQuantityPay(data.debtId, BigInt(data.amount));
    }
    manyMonthPay(data) {
        return this.debtService.manyMonthPay(data.debtId, data.monthCount);
    }
    debtDate(data, req) {
        const sellerId = req['user'].id;
        return this.debtService.debtDate(data, sellerId);
    }
    findAll(filter, req) {
        const sellerId = req['user'].id;
        return this.debtService.findAll(filter, sellerId);
    }
    findOne(id) {
        return this.debtService.findOne(id);
    }
    update(id, updateDebtDto) {
        return this.debtService.update(id, updateDebtDto);
    }
    remove(id) {
        return this.debtService.remove(id);
    }
};
exports.LoansController = LoansController;
__decorate([
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    (0, common_1.Get)('paymant-history'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], LoansController.prototype, "pay", null);
__decorate([
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_debt_dto_1.CreateDebtDto, Object]),
    __metadata("design:returntype", void 0)
], LoansController.prototype, "create", null);
__decorate([
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    (0, common_1.Post)('oneMonth'),
    (0, swagger_1.ApiBody)({
        schema: {
            type: 'object',
            properties: {
                debtId: {
                    type: 'string',
                    example: '1234',
                },
            },
            required: ['debtId'],
        },
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], LoansController.prototype, "oneMonthPay", null);
__decorate([
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    (0, common_1.Post)('anyQuantity'),
    (0, swagger_1.ApiBody)({
        schema: {
            type: 'object',
            properties: {
                debtId: {
                    type: 'string',
                    example: '1234',
                },
                amount: {
                    type: 'number',
                    example: '1234',
                },
            },
            required: ['debtId', 'amount'],
        },
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], LoansController.prototype, "anyQuantityPay", null);
__decorate([
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    (0, common_1.Post)('manyMonth'),
    (0, swagger_1.ApiBody)({
        schema: {
            type: 'object',
            properties: {
                debtId: {
                    type: 'string',
                    example: '1234',
                },
                monthCount: {
                    type: 'number',
                    example: '2',
                },
            },
            required: ['debtId', 'monthCount'],
        },
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], LoansController.prototype, "manyMonthPay", null);
__decorate([
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    (0, common_1.Get)('date'),
    (0, swagger_1.ApiQuery)({ name: 'date', required: false, type: Date }),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [debt_date_dto_1.DebtDaterDto, Object]),
    __metadata("design:returntype", void 0)
], LoansController.prototype, "debtDate", null);
__decorate([
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    (0, common_1.Get)(),
    (0, swagger_1.ApiQuery)({ name: 'search', required: false, type: String }),
    (0, swagger_1.ApiQuery)({ name: 'page', required: false, type: Number, example: 1 }),
    (0, swagger_1.ApiQuery)({ name: 'limit', required: false, type: Number, example: 10 }),
    (0, swagger_1.ApiQuery)({ name: 'debtorId', required: false, type: String }),
    (0, swagger_1.ApiQuery)({ name: 'isActive', required: false, type: Boolean }),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [debt_filter_dto_1.DebtFilterDto, Object]),
    __metadata("design:returntype", void 0)
], LoansController.prototype, "findAll", null);
__decorate([
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], LoansController.prototype, "findOne", null);
__decorate([
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_debt_dto_1.UpdateDebtDto]),
    __metadata("design:returntype", void 0)
], LoansController.prototype, "update", null);
__decorate([
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], LoansController.prototype, "remove", null);
exports.LoansController = LoansController = __decorate([
    (0, common_1.Controller)('loans'),
    __metadata("design:paramtypes", [loans_service_1.LoansService])
], LoansController);
//# sourceMappingURL=loans.controller.js.map