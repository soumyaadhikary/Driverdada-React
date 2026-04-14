import { DutyService } from './duty.service';
export declare class DutyController {
    private dutyService;
    constructor(dutyService: DutyService);
    create(body: any): Promise<{
        createdAt: Date;
        id: number;
        date: Date;
        startTime: Date;
        endTime: Date | null;
        status: import(".prisma/client").$Enums.DutyStatus;
        clientId: number;
    }>;
    assign(id: string, body: any): Promise<{
        message: string;
    }>;
    start(id: string): Promise<{
        message: string;
    }>;
    complete(id: string): Promise<{
        message: string;
    }>;
}
