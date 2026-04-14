import { PrismaService } from '../prisma/prisma.service';
export declare class ClientService {
    private prisma;
    constructor(prisma: PrismaService);
    create(data: {
        name: string;
        phone: string;
        company?: string;
    }): Promise<{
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
