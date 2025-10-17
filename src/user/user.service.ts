import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Role, User } from '../entities/user.entity';
import { FindOptionsWhere, Repository } from 'typeorm';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private userRepo: Repository<User>,
  ) {}

  async getUserWhere(where: FindOptionsWhere<User>): Promise<User | null> {
    return await this.userRepo.findOne({ where });
  }

  async getUsersWhere(where: FindOptionsWhere<User>): Promise<User[]> {
    return await this.userRepo.find({ where });
  }

  async createUser(data: Partial<User>): Promise<User> {
    const user = this.userRepo.create({
      userName: data?.userName,
      email: data.email,
      password: data.password,
      role: data.role || Role.USER,
    });

    return await this.userRepo.save(user);
  }

  async updateUser(id: number, data: Partial<User>): Promise<User> {
    const user = await this.userRepo.findOne({ where: { id } });
    if (!user) throw new NotFoundException('User not found');

    Object.assign(user, data);
    return await this.userRepo.save(user);
  }
}
