import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Habit } from '../entities/habit.entity';
import { FindOptionsWhere, Repository } from 'typeorm';
import { CreateHabitDto } from './dtos/create-habit.dto';
import { UserService } from '../user/user.service';
import { UpdateHabitDto } from './dtos/update-habit.dto';

@Injectable()
export class HabitService {
  constructor(
    @InjectRepository(Habit)
    private habitRepo: Repository<Habit>,
    private userService: UserService,
  ) {}

  async createHabit(dto: CreateHabitDto) {
    const { name, description, userId, type, xp } = dto;
    const user = userId
      ? (await this.userService.getUserWhere({ id: userId })) || undefined
      : undefined;
    const habit = this.habitRepo.create({
      name,
      description,
      user,
      type,
      xp,
    });

    const { user: _, ...result } = await this.habitRepo.save(habit);

    return { ...result, userId: user?.id };
  }

  //   async updateHabit(habitId: number, data: UpdateHabitDto) {
  //     const { userId, ...rest } = data;
  //     const habit = await this.habitRepo.findOne({
  //       where: { id: habitId },
  //       relations: ['user'], // 👈 important
  //     });
  //     if (!habit)
  //       throw new NotFoundException(`Habit with id: ${habitId} is not found.`);

  //     let user;
  //     if (data.hasOwnProperty('userId')) {
  //       if (userId === null) {
  //         habit.user = null;
  //         habit.userId = null;
  //       } else if (userId !== undefined) {
  //         user = await this.userService.getUserWhere({ id: userId });
  //         habit.user = user ?? undefined;
  //       }
  //     }

  //     console.log({ habit });
  //     Object.assign(habit, rest);

  //     const { user: _, ...updated } = await this.habitRepo.save(habit);
  //     return updated;
  //   }

  async getHabitWhere(where: FindOptionsWhere<Habit>): Promise<Habit | null> {
    return await this.habitRepo.findOne({ where });
  }

  async getHabitsWhere(where: FindOptionsWhere<Habit>): Promise<Habit[]> {
    return await this.habitRepo.find({ where });
  }
}
