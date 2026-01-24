import { createZodDto } from 'nestjs-zod';
import { AuthLoginRequestSchema } from '@packages/schemas';

export class AuthLoginRequestDto extends createZodDto(AuthLoginRequestSchema) {}
