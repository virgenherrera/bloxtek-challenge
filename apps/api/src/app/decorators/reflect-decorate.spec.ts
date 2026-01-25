/* eslint-disable @typescript-eslint/no-require-imports */

describe('UT:ReflectDecorateFallback', () => {
  it('loads decorated modules without Reflect.decorate', () => {
    const reflect = Reflect as unknown as { decorate?: unknown };
    const original = reflect.decorate;

    try {
      reflect.decorate = undefined;
      jest.resetModules();

      const { HealthController } = require('../controllers/health.controller');
      const { AuthController } = require('../modules/auth/auth.controller');
      const { AuthService } = require('../modules/auth/auth.service');
      const { JwtAuthGuard } = require('../modules/auth/jwt-auth.guard');

      expect(HealthController).toBeDefined();
      expect(AuthController).toBeDefined();
      expect(AuthService).toBeDefined();
      expect(JwtAuthGuard).toBeDefined();
    } finally {
      if (original) {
        reflect.decorate = original;
      } else {
        delete reflect.decorate;
      }
    }
  });
});
