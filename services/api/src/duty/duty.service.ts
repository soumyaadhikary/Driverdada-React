import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AssignDriverDto } from './dto/assign-driver.dto';
import { CreateDutyDto } from './dto/create-duty.dto';

@Injectable()
export class DutyService {
  constructor(private prisma: PrismaService) {}

  // 🟢 CREATE DUTY
  async createDuty(createDutyDto: CreateDutyDto) {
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

  // 🚗 ASSIGN DRIVER
  async assignDriver(dutyId: number, assignDriverDto: AssignDriverDto) {
    const { driverId } = assignDriverDto;

    const duty = await this.prisma.duty.findUnique({
      where: { id: dutyId },
    });

    if (!duty) {
      throw new NotFoundException('Duty not found');
    }

    // Close previous assignment if exists
    await this.prisma.assignment.updateMany({
      where: {
        dutyId,
        relievedAt: null,
      },
      data: {
        relievedAt: new Date(),
      },
    });

    // Create new assignment
    await this.prisma.assignment.create({
      data: {
        dutyId,
        driverId,
      },
    });

    // Update duty status
    await this.prisma.duty.update({
      where: { id: dutyId },
      data: { status: 'ASSIGNED' },
    });

    // Log event
    await this.prisma.dutyLog.create({
      data: {
        dutyId,
        action: 'ASSIGNED',
      },
    });

    return { message: 'Driver assigned successfully' };
  }

  // ▶️ START DUTY
  async startDuty(dutyId: number) {
    const duty = await this.prisma.duty.findUnique({
      where: { id: dutyId },
    });

    if (!duty) {
      throw new NotFoundException('Duty not found');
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

  // 🏁 COMPLETE DUTY
  async completeDuty(dutyId: number) {
    const duty = await this.prisma.duty.findUnique({
      where: { id: dutyId },
    });

    if (!duty) {
      throw new NotFoundException('Duty not found');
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
}
