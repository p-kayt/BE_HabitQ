import {
  Body,
  Controller,
  Param,
  ParseIntPipe,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { HabitService } from './habit.service';
import { CreateHabitDto } from './dtos/create-habit.dto';
import { Habit } from '../entities/habit.entity';
import { UpdateHabitDto } from './dtos/update-habit.dto';

@Controller('habit')
export class HabitController {
  constructor(private habitService: HabitService) {}

  @Post('create')
  async createHabit(@Body() dto: CreateHabitDto) {
    const habit = await this.habitService.createHabit(dto);
    return { data: habit };
  }

  // @Put('update/:habitId')
  // async updateHabit(
  //   @Param('habitId', ParseIntPipe) habitId: number,
  //   @Body() data: UpdateHabitDto,
  // ) {
  //   const result = await this.habitService.updateHabit(habitId, data);
  //   return { data: result };
  // }
}
