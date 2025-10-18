import { Transform } from 'class-transformer';
import { IsEnum, IsNumber, IsOptional, IsString } from 'class-validator';
import { HabitStatus, HabitType } from '../../entities/habit.entity';

export class UpdateHabitDto {
  @IsOptional()
  @IsString()
  name: string;

  @IsOptional()
  @IsNumber()
  @Transform(({ value }) =>
    value === null || value === undefined || value === ''
      ? undefined
      : Number(value),
  )
  userId?: number;

  @IsOptional()
  @IsString()
  description: string;

  @IsOptional()
  @IsNumber()
  @Transform(({ value }) =>
    value === null || value === undefined || value === ''
      ? undefined
      : Number(value),
  )
  xp?: number;

  @IsOptional()
  @IsEnum(HabitStatus, {
    message: `status must be one of: ${Object.values(HabitStatus).join(', ')}`,
  })
  status?: HabitStatus;

  @IsOptional()
  @IsEnum(HabitType, {
    message: `type must be one of: ${Object.values(HabitType).join(', ')}`,
  })
  type?: HabitType;
}
