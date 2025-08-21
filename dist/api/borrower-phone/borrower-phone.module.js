"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BorrowerPhoneModule = void 0;
const common_1 = require("@nestjs/common");
const borrower_phone_service_1 = require("./borrower-phone.service");
const borrower_phone_controller_1 = require("./borrower-phone.controller");
let BorrowerPhoneModule = class BorrowerPhoneModule {
};
exports.BorrowerPhoneModule = BorrowerPhoneModule;
exports.BorrowerPhoneModule = BorrowerPhoneModule = __decorate([
    (0, common_1.Module)({
        controllers: [borrower_phone_controller_1.BorrowerPhoneController],
        providers: [borrower_phone_service_1.BorrowerPhoneService],
    })
], BorrowerPhoneModule);
//# sourceMappingURL=borrower-phone.module.js.map