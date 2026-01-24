import { z } from 'zod';
import { TruthyExpression } from '@packages/constants';

export const HealthQuerySchema = z
  .object({
    appMeta: z.coerce
      .string()
      .optional()
      .transform((value) => TruthyExpression.test(`${value}`))
      .describe(
        'Set to true to include application metadata (package name and version from package.json) in the health response.',
      ),
    uptime: z.coerce
      .string()
      .optional()
      .transform((value) => TruthyExpression.test(`${value}`))
      .describe(
        'Set to true to include service uptime information (in seconds) in the health response.',
      ),
  })
  .strip();

export type HealthQuery = z.infer<typeof HealthQuerySchema>;

export const HealthResponseSchema = z
  .object({
    status: z
      .literal('OK')
      .describe(
        'Constant health status indicator returned when the service responds.',
      ),
    appMeta: z
      .string()
      .optional()
      .describe(
        'Present when `appMeta` query parameter is true and contains the package name and version from package.json.',
      ),
    uptime: z
      .string()
      .optional()
      .describe(
        'Present when `uptime` query parameter is true and contains a human-friendly duration describing how long the service has been running.',
      ),
  })
  .strict()
  .meta({ title: 'HealthResponseDto' });

export type HealthResponse = z.infer<typeof HealthResponseSchema>;
