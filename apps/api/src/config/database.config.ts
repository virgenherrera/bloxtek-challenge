import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

export class DatabaseConfig extends createZodDto(
  z
    .object({
      DATABASE_URL: z.url(),
    })
    .transform((value) => ({
      databaseUrl: value.DATABASE_URL,
    })),
) {}
