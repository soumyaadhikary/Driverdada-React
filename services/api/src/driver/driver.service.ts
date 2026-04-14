import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class DriverService {
  constructor(private prisma: PrismaService) {}

  create() {
    return this.prisma.driver.create({
      data: {
        name: 'Test Driver',
        phone: '9999999999',
        licenseNo: 'ABC123',
      },
    });
  }

  findAll() {
    return this.prisma.driver.findMany();
  }
}
