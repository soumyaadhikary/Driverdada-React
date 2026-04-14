import { PrismaService } from '../prisma/prisma.service';
import { AssignDriverDto } from './dto/assign-driver.dto';
import { CreateDutyDto } from './dto/create-duty.dto';
export declare class DutyService {
    private prisma;
    constructor(prisma: PrismaService);
    createDuty(createDutyDto: CreateDutyDto): Promise<{
        createdAt: Date;
        id: number;
        date: Date;
        startTime: Date;
        endTime: Date | null;
        clientId: number;
        status: import(".prisma/client").$Enums.DutyStatus;
    }>;
    assignDriver(dutyId: number, assignDriverDto: AssignDriverDto): Promise<{
        message: string;
    }>;
    startDuty(dutyId: number): Promise<{
        message: string;
    }>;
    completeDuty(dutyId: number): Promise<{
        message: string;
    }>;
}
