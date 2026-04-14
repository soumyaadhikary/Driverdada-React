import { Body, Controller, Param, ParseIntPipe, Post } from '@nestjs/common';
import { DutyService } from './duty.service';
import { AssignDriverDto } from './dto/assign-driver.dto';
import { CreateDutyDto } from './dto/create-duty.dto';

@Controller('duties')
export class DutyController {
  constructor(private dutyService: DutyService) {}

  @Post()
  create(@Body() createDutyDto: CreateDutyDto) {
    return this.dutyService.createDuty(createDutyDto);
  }

  @Post(':id/assign')
  assign(
    @Param('id', ParseIntPipe) id: number,
    @Body() assignDriverDto: AssignDriverDto,
  ) {
    return this.dutyService.assignDriver(id, assignDriverDto);
  }

  @Post(':id/start')
  start(@Param('id', ParseIntPipe) id: number) {
    return this.dutyService.startDuty(id);
  }

  @Post(':id/complete')
  complete(@Param('id', ParseIntPipe) id: number) {
    return this.dutyService.completeDuty(id);
  }
}
