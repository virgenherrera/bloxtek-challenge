import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

describe('UT:AuthController', () => {
  const authService = {
    register: jest.fn(),
    login: jest.fn(),
    getMe: jest.fn(),
  };

  let controller: AuthController;

  beforeEach(() => {
    jest.clearAllMocks();
    controller = new AuthController(authService as unknown as AuthService);
  });

  it('should register a user', async () => {
    authService.register.mockResolvedValue({
      accessToken: 'token',
      user: { id: '1', email: 'user@test.com', name: 'User', createdAt: '' },
    });

    const response = (await controller.register({
      email: 'user@test.com',
      name: 'User',
      password: 'P@ssw0rd!',
    })) as { accessToken: string };

    expect(authService.register).toHaveBeenCalled();
    expect(response.accessToken).toBe('token');
  });

  it('should login a user', async () => {
    authService.login.mockResolvedValue({
      accessToken: 'token',
      user: { id: '1', email: 'user@test.com', name: 'User', createdAt: '' },
    });

    const response = (await controller.login({
      email: 'user@test.com',
      password: 'P@ssw0rd!',
    })) as { user: { email: string } };

    expect(authService.login).toHaveBeenCalled();
    expect(response.user.email).toBe('user@test.com');
  });

  it('should return the authenticated user', async () => {
    authService.getMe.mockResolvedValue({
      id: '1',
      email: 'user@test.com',
      name: 'User',
      createdAt: '',
    });

    const response = (await controller.me({
      user: { sub: '1', email: 'user@test.com' },
    } as never)) as { user: { id: string } };

    expect(authService.getMe).toHaveBeenCalledWith('1');
    expect(response.user.id).toBe('1');
  });
});
