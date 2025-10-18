import { Module } from '@nestjs/common';
import { HabitLogService } from './habit-log.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HabitLog } from '../entities/habit-log.entity';

@Module({
  providers: [HabitLogService],
  exports: [HabitLogService],
  imports: [TypeOrmModule.forFeature([HabitLog])],
})
export class HabitLogModule {}
