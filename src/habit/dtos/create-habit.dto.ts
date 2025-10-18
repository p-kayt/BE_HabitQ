import { IsEnum, IsNumber, IsOptional, IsString } from 'class-validator';
import { HabitType } from '../../entities/habit.entity';
import { Transform } from 'class-transformer';

export class CreateHabitDto {
  @IsString()
  name: string;

  @IsNumber()
  @IsOptional()
  @Transform(({ value }) =>
    value === null || value === undefined || value === ''
      ? undefined
      : Number(value),
  )
  userId?: number;

  @IsString()
  @IsOptional()
  description: string;

  @IsNumber()
  @IsOptional()
  @Transform(({ value }) =>
    value === null || value === undefined || value === ''
      ? undefined
      : Number(value),
  )
  xp?: number;

  @IsEnum(HabitType, {
    message: `type must be one of: ${Object.values(HabitType).join(', ')}`,
  })
  @IsOptional()
  type?: HabitType;
}
