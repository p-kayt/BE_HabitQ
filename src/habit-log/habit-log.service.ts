import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { HabitLog } from '../entities/habit-log.entity';
import { Repository } from 'typeorm';

@Injectable()
export class HabitLogService {
  constructor(
    @InjectRepository(HabitLog)
    private habitLogRepo: Repository<HabitLog>,
  ) {}
}
