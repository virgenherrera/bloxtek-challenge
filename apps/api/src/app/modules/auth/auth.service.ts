import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import bcrypt from 'bcrypt';

import { AuthConfig } from '../../../config';
import { InjectConfig } from '../../decorators';
import { PrismaService } from '../prisma/prisma.service';
import { AuthTokenPayload } from './auth.types';

type AuthUserEntity = {
  id: string;
  email: string;
  name: string;
  passwordHash: string;
  createdAt: Date;
};

export type AuthUserView = {
  id: string;
  email: string;
  name: string;
  createdAt: string;
};

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    @InjectConfig(AuthConfig) private readonly authConfig: AuthConfig,
  ) {}

  async register(payload: {
    email: string;
    name: string;
    password: string;
  }): Promise<{ accessToken: string; user: AuthUserView }> {
    const existing = await this.prisma.user.findUnique({
      where: { email: payload.email },
    });

    if (existing) {
      throw new ConflictException('Email is already in use.');
    }

    const passwordHash = await bcrypt.hash(
      payload.password,
      this.authConfig.bcryptSaltRounds,
    );

    const user = await this.prisma.user.create({
      data: {
        email: payload.email,
        name: payload.name,
        passwordHash,
      },
    });

    return {
      accessToken: await this.createAccessToken(user),
      user: this.toAuthUserView(user),
    };
  }

  async login(payload: {
    email: string;
    password: string;
  }): Promise<{ accessToken: string; user: AuthUserView }> {
    const user = await this.prisma.user.findUnique({
      where: { email: payload.email },
    });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials.');
    }

    const isValid = await bcrypt.compare(payload.password, user.passwordHash);

    if (!isValid) {
      throw new UnauthorizedException('Invalid credentials.');
    }

    return {
      accessToken: await this.createAccessToken(user),
      user: this.toAuthUserView(user),
    };
  }

  async getMe(userId: string): Promise<AuthUserView> {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new UnauthorizedException('User not found.');
    }

    return this.toAuthUserView(user);
  }

  private async createAccessToken(user: AuthUserEntity): Promise<string> {
    const payload: AuthTokenPayload = {
      sub: user.id,
      email: user.email,
    };

    return this.jwtService.signAsync(payload, {
      secret: this.authConfig.jwtSecret,
      expiresIn: this.authConfig.jwtExpiresIn,
    });
  }

  private toAuthUserView(user: AuthUserEntity): AuthUserView {
    return {
      id: user.id,
      email: user.email,
      name: user.name,
      createdAt: user.createdAt.toISOString(),
    };
  }
}
