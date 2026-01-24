import { createZodDto } from 'nestjs-zod';
import { AuthMeResponseSchema } from '@packages/schemas';

export class AuthMeResponseDto extends createZodDto(AuthMeResponseSchema) {}
