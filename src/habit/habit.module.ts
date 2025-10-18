import { Module } from '@nestjs/common';
import { HabitService } from './habit.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Habit } from '../entities/habit.entity';
import { UserModule } from '../user/user.module';
import { HabitController } from './habit.controller';

@Module({
  providers: [HabitService],
  controllers: [HabitController],
  exports: [HabitService],
  imports: [TypeOrmModule.forFeature([Habit]), UserModule],
})
export class HabitModule {}
