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
Object.defineProperty(exports, "__esModule", { value: true });
exports.DutyService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let DutyService = class DutyService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async createDuty(createDutyDto) {
        const { clientId, date, startTime, endTime } = createDutyDto;
        const duty = await this.prisma.duty.create({
            data: {
                clientId,
                date: new Date(date),
                startTime: new Date(startTime),
                endTime: endTime ? new Date(endTime) : undefined,
                status: 'PENDING',
            },
        });
        await this.prisma.dutyLog.create({
            data: {
                dutyId: duty.id,
                action: 'CREATED',
            },
        });
        return duty;
    }
    async assignDriver(dutyId, assignDriverDto) {
        const { driverId } = assignDriverDto;
        const duty = await this.prisma.duty.findUnique({
            where: { id: dutyId },
        });
        if (!duty) {
            throw new common_1.NotFoundException('Duty not found');
        }
        await this.prisma.assignment.updateMany({
            where: {
                dutyId,
                relievedAt: null,
            },
            data: {
                relievedAt: new Date(),
            },
        });
        await this.prisma.assignment.create({
            data: {
                dutyId,
                driverId,
            },
        });
        await this.prisma.duty.update({
            where: { id: dutyId },
            data: { status: 'ASSIGNED' },
        });
        await this.prisma.dutyLog.create({
            data: {
                dutyId,
                action: 'ASSIGNED',
            },
        });
        return { message: 'Driver assigned successfully' };
    }
    async startDuty(dutyId) {
        const duty = await this.prisma.duty.findUnique({
            where: { id: dutyId },
        });
        if (!duty) {
            throw new common_1.NotFoundException('Duty not found');
        }
        await this.prisma.duty.update({
            where: { id: dutyId },
            data: { status: 'STARTED' },
        });
        await this.prisma.dutyLog.create({
            data: {
                dutyId,
                action: 'STARTED',
            },
        });
        return { message: 'Duty started' };
    }
    async completeDuty(dutyId) {
        const duty = await this.prisma.duty.findUnique({
            where: { id: dutyId },
        });
        if (!duty) {
            throw new common_1.NotFoundException('Duty not found');
        }
        await this.prisma.duty.update({
            where: { id: dutyId },
            data: {
                status: 'COMPLETED',
                endTime: new Date(),
            },
        });
        await this.prisma.dutyLog.create({
            data: {
                dutyId,
                action: 'COMPLETED',
            },
        });
        return { message: 'Duty completed' };
    }
};
exports.DutyService = DutyService;
exports.DutyService = DutyService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], DutyService);
//# sourceMappingURL=duty.service.js.map