import { ConflictException, UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthConfig } from '../../../config';
import bcrypt from 'bcrypt';

describe('UT:AuthService', () => {
  const authConfig = {
    jwtSecret: 'test-secret',
    jwtExpiresIn: '1h',
    bcryptSaltRounds: 10,
  } as AuthConfig;

  const prisma = {
    user: {
      findUnique: jest.fn(),
      create: jest.fn(),
    },
  };

  const jwtService = {
    signAsync: jest.fn(),
  };

  let service: AuthService;

  beforeEach(() => {
    jest.clearAllMocks();
    service = new AuthService(prisma as never, jwtService as never, authConfig);
  });

  it('should register a user and return token', async () => {
    prisma.user.findUnique.mockResolvedValue(null);
    prisma.user.create.mockResolvedValue({
      id: 'user-1',
      email: 'test@example.com',
      name: 'Test User',
      passwordHash: 'hash',
      createdAt: new Date('2026-01-24T00:00:00.000Z'),
    });
    jest.spyOn(bcrypt, 'hash').mockResolvedValue('hash');
    jwtService.signAsync.mockResolvedValue('token');

    const result = await service.register({
      email: 'test@example.com',
      name: 'Test User',
      password: 'P@ssw0rd!',
    });

    expect(result.accessToken).toBe('token');
    expect(result.user.email).toBe('test@example.com');
    expect(prisma.user.create).toHaveBeenCalled();
  });

  it('should reject duplicate email on register', async () => {
    prisma.user.findUnique.mockResolvedValue({
      id: 'user-1',
      email: 'test@example.com',
    });

    await expect(
      service.register({
        email: 'test@example.com',
        name: 'Test User',
        password: 'P@ssw0rd!',
      }),
    ).rejects.toBeInstanceOf(ConflictException);
  });

  it('should login with valid credentials', async () => {
    prisma.user.findUnique.mockResolvedValue({
      id: 'user-1',
      email: 'test@example.com',
      name: 'Test User',
      passwordHash: 'hash',
      createdAt: new Date('2026-01-24T00:00:00.000Z'),
    });
    jest.spyOn(bcrypt, 'compare').mockResolvedValue(true);
    jwtService.signAsync.mockResolvedValue('token');

    const result = await service.login({
      email: 'test@example.com',
      password: 'P@ssw0rd!',
    });

    expect(result.accessToken).toBe('token');
  });

  it('should reject invalid credentials on login', async () => {
    prisma.user.findUnique.mockResolvedValue(null);

    await expect(
      service.login({ email: 'test@example.com', password: 'P@ssw0rd!' }),
    ).rejects.toBeInstanceOf(UnauthorizedException);
  });

  it('should reject wrong password on login', async () => {
    prisma.user.findUnique.mockResolvedValue({
      id: 'user-1',
      email: 'test@example.com',
      name: 'Test User',
      passwordHash: 'hash',
      createdAt: new Date('2026-01-24T00:00:00.000Z'),
    });
    jest.spyOn(bcrypt, 'compare').mockResolvedValue(false);

    await expect(
      service.login({ email: 'test@example.com', password: 'P@ssw0rd!' }),
    ).rejects.toBeInstanceOf(UnauthorizedException);
  });

  it('should return user profile for me', async () => {
    prisma.user.findUnique.mockResolvedValue({
      id: 'user-1',
      email: 'test@example.com',
      name: 'Test User',
      passwordHash: 'hash',
      createdAt: new Date('2026-01-24T00:00:00.000Z'),
    });

    const user = await service.getMe('user-1');

    expect(user.id).toBe('user-1');
    expect(user.email).toBe('test@example.com');
  });

  it('should reject missing user for me', async () => {
    prisma.user.findUnique.mockResolvedValue(null);

    await expect(service.getMe('missing')).rejects.toBeInstanceOf(
      UnauthorizedException,
    );
  });
});
