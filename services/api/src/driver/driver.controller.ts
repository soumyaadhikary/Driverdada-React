import { Controller, Get, Post } from '@nestjs/common';
import { DriverService } from './driver.service';

@Controller('drivers')
export class DriverController {
  constructor(private readonly driverService: DriverService) {}

  @Post()
  create() {
    return this.driverService.create();
  }

  @Get()
  findAll() {
    return this.driverService.findAll();
  }
}
