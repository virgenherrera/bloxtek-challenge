import { createZodDto } from 'nestjs-zod';
import { AuthResponseSchema } from '@packages/schemas';

export class AuthResponseDto extends createZodDto(AuthResponseSchema) {}
