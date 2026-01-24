import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

export class AuthConfig extends createZodDto(
  z
    .object({
      JWT_SECRET: z.string().min(1),
      JWT_EXPIRES_IN: z.coerce.number().int().min(1),
      BCRYPT_SALT_ROUNDS: z.coerce.number().int().min(8).max(15),
    })
    .transform((value) => ({
      jwtSecret: value.JWT_SECRET,
      jwtExpiresIn: value.JWT_EXPIRES_IN,
      bcryptSaltRounds: value.BCRYPT_SALT_ROUNDS,
    })),
) {}
