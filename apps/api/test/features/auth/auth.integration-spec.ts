import { PrismaClient } from '@prisma/client';

import { getTestContext } from '../../utils/getTestContext.util';

describe('integration: /auth', () => {
  const prisma = new PrismaClient();

  beforeAll(async () => {
    await prisma.$connect();
    await prisma.user.deleteMany();
  });

  afterAll(async () => {
    await prisma.user.deleteMany();
    await prisma.$disconnect();
  });

  it('should register a new user', async () => {
    const { app, request } = await getTestContext();

    const response = await request.post('/auth/register').send({
      email: 'test.user@example.com',
      name: 'Test User',
      password: 'P@ssw0rd!',
    });

    expect(response.status).toBe(201);
    const body = response.body as {
      accessToken: string;
      user: { email: string };
    };

    expect(body.accessToken).toBeDefined();
    expect(body.user.email).toBe('test.user@example.com');

    await app.close();
  });

  it('should login and access the protected profile', async () => {
    const { app, request } = await getTestContext();

    await request.post('/auth/register').send({
      email: 'login.user@example.com',
      name: 'Login User',
      password: 'P@ssw0rd!',
    });

    const loginResponse = await request.post('/auth/login').send({
      email: 'login.user@example.com',
      password: 'P@ssw0rd!',
    });

    expect(loginResponse.status).toBe(200);
    const loginBody = loginResponse.body as { accessToken: string };
    const token = loginBody.accessToken;

    const meResponse = await request
      .get('/auth/me')
      .set('Authorization', `Bearer ${token}`);

    expect(meResponse.status).toBe(200);
    const meBody = meResponse.body as { user: { email: string } };

    expect(meBody.user.email).toBe('login.user@example.com');

    await app.close();
  });

  it('should block access without a token', async () => {
    const { app, request } = await getTestContext();

    const response = await request.get('/auth/me');

    expect(response.status).toBe(401);

    await app.close();
  });
});
