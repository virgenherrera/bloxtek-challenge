import { DatabaseConfig } from '../../../config';
import { PrismaService } from './prisma.service';

describe('UT:PrismaService', () => {
  const mockDatabaseConfig = {
    databaseUrl: 'postgresql://user:pass@localhost:5432/test',
  } as unknown as DatabaseConfig;

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('should connect on module init', async () => {
    const service = new PrismaService(mockDatabaseConfig);
    const connectSpy = jest
      .spyOn(service, '$connect')
      .mockResolvedValue(undefined as never);

    await service.onModuleInit();

    expect(connectSpy).toHaveBeenCalled();
  });

  it('should disconnect on module destroy', async () => {
    const service = new PrismaService(mockDatabaseConfig);
    const disconnectSpy = jest
      .spyOn(service, '$disconnect')
      .mockResolvedValue(undefined as never);

    await service.onModuleDestroy();

    expect(disconnectSpy).toHaveBeenCalled();
  });
});
