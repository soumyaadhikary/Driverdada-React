import { ClientService } from './client.service';
export declare class ClientController {
    private clientService;
    constructor(clientService: ClientService);
    create(body: any): Promise<{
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
