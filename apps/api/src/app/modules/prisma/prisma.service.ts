import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { DatabaseConfig } from '../../../config';
import { InjectConfig } from '../../decorators';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  constructor(
    @InjectConfig(DatabaseConfig) readonly appConfig: DatabaseConfig,
  ) {
    super({
      datasourceUrl: appConfig.databaseUrl,
    });
  }

  async onModuleInit() {
    await this.$connect();
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
