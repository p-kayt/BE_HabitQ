import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  CreateDateColumn,
  UpdateDateColumn,
  JoinColumn,
} from 'typeorm';
import { User } from './user.entity';
import { HabitLog } from './habit-log.entity';

export enum HabitStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  CLAIMED = 'CLAIMED',
}

export enum HabitType {
  DAILY = 'DAILY',
  WEEKLY = 'WEEKLY',
  MONTHLY = 'MONTHLY',
  YEARLY = 'YEARLY',
}

@Entity('habit')
export class Habit {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'user_id', nullable: true })
  userId?: number | null;

  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column({ type: 'text', nullable: true })
  description?: string;

  @Column({ type: 'int', default: 0 })
  xp: number;

  @Column({
    type: 'enum',
    enum: HabitStatus,
    default: HabitStatus.ACTIVE,
  })
  status: HabitStatus;

  @Column({
    type: 'enum',
    enum: HabitType,
    default: HabitType.DAILY,
  })
  type: HabitType;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  //relation
  @ManyToOne(() => User, (user) => user.habits, { onDelete: 'SET NULL' })
  @JoinColumn({ name: 'user_id' })
  user?: User | null;

  @OneToMany(() => HabitLog, (log) => log.habit)
  logs: HabitLog[];
}
