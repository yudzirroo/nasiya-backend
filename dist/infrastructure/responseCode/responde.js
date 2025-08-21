"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.successResponse = successResponse;
function successResponse(data, message = 'Success', status_code = 200, meta) {
    return {
        status_code,
        message,
        data: JSON.parse(JSON.stringify(data, (_, value) => typeof value === 'bigint' ? Number(value) : value)),
        meta,
    };
}
//# sourceMappingURL=responde.js.map