import { Type } from 'class-transformer';
import { IsDateString, IsInt, IsOptional, Min } from 'class-validator';

export class CreateDutyDto {
  @IsDateString()
  date: string;

  @IsDateString()
  startTime: string;

  @IsOptional()
  @IsDateString()
  endTime?: string;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  clientId: number;
}
