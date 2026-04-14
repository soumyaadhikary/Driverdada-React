import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { DriverModule } from './driver/driver.module';
import { DutyModule } from './duty/duty.module';
import { ClientModule } from './client/client.module';

@Module({
  imports: [PrismaModule, DriverModule, DutyModule, ClientModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
