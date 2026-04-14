import { ClientService } from './client.service';
import { CreateClientDto } from './dto/create-client.dto';
export declare class ClientController {
    private clientService;
    constructor(clientService: ClientService);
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
