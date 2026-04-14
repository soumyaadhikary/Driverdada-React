import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateDriverDto } from './dto/create-driver.dto';

@Injectable()
export class DriverService {
  constructor(private prisma: PrismaService) {}

  create(createDriverDto: CreateDriverDto) {
    const { licenseExpiry, ...driverData } = createDriverDto;

    return this.prisma.driver.create({
      data: {
        ...driverData,
        licenseExpiry: licenseExpiry ? new Date(licenseExpiry) : undefined,
      },
    });
  }

  findAll() {
    return this.prisma.driver.findMany();
  }
}
