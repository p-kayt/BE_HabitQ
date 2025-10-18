import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
} from 'typeorm';
import { User } from './user.entity';
import { Habit } from './habit.entity';

@Entity('habit_log')
export class HabitLog {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'habit_id', nullable: true })
  habitId?: number;

  @Column({ name: 'user_id', nullable: true })
  userId?: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  //relation
  @ManyToOne(() => User, (user) => user.habitLogs, { onDelete: 'CASCADE' })
  user?: User;

  @ManyToOne(() => Habit, (habit) => habit.logs, { onDelete: 'CASCADE' })
  habit?: Habit;
}
