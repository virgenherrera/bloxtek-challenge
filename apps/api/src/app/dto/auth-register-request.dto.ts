import { createZodDto } from 'nestjs-zod';
import { AuthRegisterRequestSchema } from '@packages/schemas';

export class AuthRegisterRequestDto extends createZodDto(
  AuthRegisterRequestSchema,
) {}
