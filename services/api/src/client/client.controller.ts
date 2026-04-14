import { Controller, Post, Get, Body } from '@nestjs/common';
import { ClientService } from './client.service';

@Controller('clients')
export class ClientController {
  constructor(private clientService: ClientService) {}

  @Post()
  create(@Body() body: any) {
    return this.clientService.create(body);
  }

  @Get()
  findAll() {
    return this.clientService.findAll();
  }
}
