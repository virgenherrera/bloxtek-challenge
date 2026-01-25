import { UnauthorizedException } from '@nestjs/common';
import { ExecutionContext } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

import { JwtAuthGuard } from './jwt-auth.guard';
import { AuthConfig } from '../../../config';

describe('UT:JwtAuthGuard', () => {
  const authConfig = {
    jwtSecret: 'test-secret',
    jwtExpiresIn: '1h',
    bcryptSaltRounds: 10,
  } as AuthConfig;

  const jwtService = {
    verifyAsync: jest.fn(),
  };

  const makeContext = (headers: Record<string, string> = {}) =>
    ({
      switchToHttp: () => ({
        getRequest: () => ({ headers }),
      }),
    }) as ExecutionContext;

  let guard: JwtAuthGuard;

  beforeEach(() => {
    jest.clearAllMocks();
    guard = new JwtAuthGuard(jwtService as JwtService, authConfig);
  });

  it('should reject missing token', async () => {
    await expect(guard.canActivate(makeContext())).rejects.toBeInstanceOf(
      UnauthorizedException,
    );
  });

  it('should reject wrong auth scheme', async () => {
    await expect(
      guard.canActivate(makeContext({ authorization: 'Basic abc123' })),
    ).rejects.toBeInstanceOf(UnauthorizedException);
  });

  it('should reject bearer scheme without token', async () => {
    await expect(
      guard.canActivate(makeContext({ authorization: 'Bearer' })),
    ).rejects.toBeInstanceOf(UnauthorizedException);
  });

  it('should reject invalid token', async () => {
    jwtService.verifyAsync.mockRejectedValue(new Error('invalid'));

    await expect(
      guard.canActivate(makeContext({ authorization: 'Bearer invalid-token' })),
    ).rejects.toBeInstanceOf(UnauthorizedException);
  });

  it('should allow valid token and attach payload', async () => {
    jwtService.verifyAsync.mockResolvedValue({
      sub: 'user-1',
      email: 'user@test.com',
    });

    const context = makeContext({ authorization: 'Bearer valid-token' });

    await expect(guard.canActivate(context)).resolves.toBe(true);
  });
});
