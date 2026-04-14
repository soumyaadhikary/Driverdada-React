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
const assign_driver_dto_1 = require("./dto/assign-driver.dto");
const create_duty_dto_1 = require("./dto/create-duty.dto");
let DutyController = class DutyController {
    constructor(dutyService) {
        this.dutyService = dutyService;
    }
    create(createDutyDto) {
        return this.dutyService.createDuty(createDutyDto);
    }
    assign(id, assignDriverDto) {
        return this.dutyService.assignDriver(id, assignDriverDto);
    }
    start(id) {
        return this.dutyService.startDuty(id);
    }
    complete(id) {
        return this.dutyService.completeDuty(id);
    }
};
exports.DutyController = DutyController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_duty_dto_1.CreateDutyDto]),
    __metadata("design:returntype", void 0)
], DutyController.prototype, "create", null);
__decorate([
    (0, common_1.Post)(':id/assign'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, assign_driver_dto_1.AssignDriverDto]),
    __metadata("design:returntype", void 0)
], DutyController.prototype, "assign", null);
__decorate([
    (0, common_1.Post)(':id/start'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], DutyController.prototype, "start", null);
__decorate([
    (0, common_1.Post)(':id/complete'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], DutyController.prototype, "complete", null);
exports.DutyController = DutyController = __decorate([
    (0, common_1.Controller)('duties'),
    __metadata("design:paramtypes", [duty_service_1.DutyService])
], DutyController);
//# sourceMappingURL=duty.controller.js.map