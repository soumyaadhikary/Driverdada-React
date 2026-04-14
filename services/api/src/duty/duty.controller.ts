import { Controller, Post, Body, Param } from '@nestjs/common';
import { DutyService } from './duty.service';

@Controller('duties')
export class DutyController {
  constructor(private dutyService: DutyService) {}

  @Post()
  create(@Body() body: any) {
    return this.dutyService.createDuty(
      body.clientId,
      new Date(body.date),
      new Date(body.startTime),
    );
  }

  @Post(':id/assign')
  assign(@Param('id') id: string, @Body() body: any) {
    return this.dutyService.assignDriver(Number(id), body.driverId);
  }

  @Post(':id/start')
  start(@Param('id') id: string) {
    return this.dutyService.startDuty(Number(id));
  }

  @Post(':id/complete')
  complete(@Param('id') id: string) {
    return this.dutyService.completeDuty(Number(id));
  }
}
