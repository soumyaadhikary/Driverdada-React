import { PrismaService } from '../prisma/prisma.service';
export declare class DutyService {
    private prisma;
    constructor(prisma: PrismaService);
    createDuty(clientId: number, date: Date, startTime: Date): Promise<{
        createdAt: Date;
        id: number;
        date: Date;
        startTime: Date;
        endTime: Date | null;
        status: import(".prisma/client").$Enums.DutyStatus;
        clientId: number;
    }>;
    assignDriver(dutyId: number, driverId: number): Promise<{
        message: string;
    }>;
    startDuty(dutyId: number): Promise<{
        message: string;
    }>;
    completeDuty(dutyId: number): Promise<{
        message: string;
    }>;
}
