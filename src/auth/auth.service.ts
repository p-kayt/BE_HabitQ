import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { UserService } from '../user/user.service';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { JwtPayload } from './strategies/jwt.strategy';
import { RegisterDto } from './dtos/register.dto';
import * as bcrypt from 'bcrypt';
import { LoginDto } from './dtos/login.dto';

@Injectable()
export class AuthService {
  constructor(
    private userService: UserService,
    private configService: ConfigService,
    private jwt: JwtService,
  ) {}

  async signToken(payload: JwtPayload): Promise<{ accessToken: string }> {
    const secret = this.configService.get('jwt.secret');
    const expiry = this.configService.get('jwt.expirationTime');

    const token = await this.jwt.signAsync(payload, {
      expiresIn: expiry,
      secret,
    });
    return { accessToken: token };
  }

  async register(dto: RegisterDto): Promise<{ accessToken: string }> {
    const existing = await this.userService.getUserWhere({ email: dto.email });
    if (existing) throw new ConflictException('Email already in use');
    const hashed = await bcrypt.hash(dto.password, 10);
    const { id, email, userName } = await this.userService.createUser({
      ...dto,
      password: hashed,
    });

    return await this.signToken({
      sub: id,
      email: email,
      userName: userName || email,
    });
  }

  async login(dto: LoginDto): Promise<{ accessToken: string }> {
    const user = await this.userService.getUserWhere({ email: dto.email });
    if (!user) throw new UnauthorizedException('Invalid credentials');

    const valid = await bcrypt.compare(dto.password, user.password);
    if (!valid) throw new UnauthorizedException('Wrong password');

    return await this.signToken({
      sub: user.id,
      email: user.email,
      userName: user.userName || user.email,
    });
  }
}
