import { createZodDto } from 'nestjs-zod';
import { HealthQuerySchema } from '@packages/schemas';

export class HealthQueryDto extends createZodDto(HealthQuerySchema) {}
