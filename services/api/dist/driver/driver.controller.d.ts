import { DriverService } from './driver.service';
import { CreateDriverDto } from './dto/create-driver.dto';
export declare class DriverController {
    private readonly driverService;
    constructor(driverService: DriverService);
    create(createDriverDto: CreateDriverDto): import(".prisma/client").Prisma.Prisma__DriverClient<{
        name: string;
        phone: string;
        licenseNo: string;
        panNumber: string | null;
        aadhaarNumber: string | null;
        licenseExpiry: Date | null;
        isAvailable: boolean;
        createdAt: Date;
        id: number;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    findAll(): import(".prisma/client").Prisma.PrismaPromise<{
        name: string;
        phone: string;
        licenseNo: string;
        panNumber: string | null;
        aadhaarNumber: string | null;
        licenseExpiry: Date | null;
        isAvailable: boolean;
        createdAt: Date;
        id: number;
    }[]>;
}
