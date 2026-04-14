import { Module } from '@nestjs/common';
import { DriverService } from './driver.service';
import { DriverController } from './driver.controller';
import { PrismaModule } from '../prisma/prisma.module'; // 👈 add this

@Module({
  imports: [PrismaModule], // 👈 VERY IMPORTANT
  controllers: [DriverController],
  providers: [DriverService],
})
export class DriverModule {}
