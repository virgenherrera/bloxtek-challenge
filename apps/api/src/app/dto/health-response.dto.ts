import { createZodDto } from 'nestjs-zod';
import { HealthResponseSchema } from '@packages/schemas';

export class HealthResponseDto extends createZodDto(HealthResponseSchema) {}
