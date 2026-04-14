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
exports.DutyController = void 0;
const common_1 = require("@nestjs/common");
const duty_service_1 = require("./duty.service");
let DutyController = class DutyController {
    constructor(dutyService) {
        this.dutyService = dutyService;
    }
    create(body) {
        return this.dutyService.createDuty(body.clientId, new Date(body.date), new Date(body.startTime));
    }
    assign(id, body) {
        return this.dutyService.assignDriver(Number(id), body.driverId);
    }
    start(id) {
        return this.dutyService.startDuty(Number(id));
    }
    complete(id) {
        return this.dutyService.completeDuty(Number(id));
    }
};
exports.DutyController = DutyController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], DutyController.prototype, "create", null);
__decorate([
    (0, common_1.Post)(':id/assign'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], DutyController.prototype, "assign", null);
__decorate([
    (0, common_1.Post)(':id/start'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], DutyController.prototype, "start", null);
__decorate([
    (0, common_1.Post)(':id/complete'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], DutyController.prototype, "complete", null);
exports.DutyController = DutyController = __decorate([
    (0, common_1.Controller)('duties'),
    __metadata("design:paramtypes", [duty_service_1.DutyService])
], DutyController);
//# sourceMappingURL=duty.controller.js.map