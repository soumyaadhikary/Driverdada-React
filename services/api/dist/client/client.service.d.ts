import { PrismaService } from '../prisma/prisma.service';
import { CreateClientDto } from './dto/create-client.dto';
export declare class ClientService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createClientDto: CreateClientDto): Promise<{
        name: string;
        phone: string;
        createdAt: Date;
        id: number;
        company: string | null;
    }>;
    findAll(): Promise<{
        name: string;
        phone: string;
        createdAt: Date;
        id: number;
        company: string | null;
    }[]>;
}
