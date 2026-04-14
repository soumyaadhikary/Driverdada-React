import { DutyService } from './duty.service';
import { AssignDriverDto } from './dto/assign-driver.dto';
import { CreateDutyDto } from './dto/create-duty.dto';
export declare class DutyController {
    private dutyService;
    constructor(dutyService: DutyService);
    create(createDutyDto: CreateDutyDto): Promise<{
        createdAt: Date;
        id: number;
        date: Date;
        startTime: Date;
        endTime: Date | null;
        clientId: number;
        status: import(".prisma/client").$Enums.DutyStatus;
    }>;
    assign(id: number, assignDriverDto: AssignDriverDto): Promise<{
        message: string;
    }>;
    start(id: number): Promise<{
        message: string;
    }>;
    complete(id: number): Promise<{
        message: string;
    }>;
}
