import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateClientDto } from './dto/create-client.dto';

@Injectable()
export class ClientService {
  constructor(private prisma: PrismaService) {}

  async create(createClientDto: CreateClientDto) {
    const { company, ...clientData } = createClientDto;

    return this.prisma.client.create({
      data: {
        ...clientData,
        company: company || undefined,
      },
    });
  }

  async findAll() {
    return this.prisma.client.findMany();
  }
}
