import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

export class DatabaseConfig extends createZodDto(
  z
    .object({
      DATABASE_URL: z.string().min(1),
    })
    .transform((value) => ({
      databaseUrl: value.DATABASE_URL,
    })),
) {}
