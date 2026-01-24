import { describe, expect, it } from 'vitest';
import { HealthResponseSchema } from './health.schema';

describe('health.schema', () => {
  it('parses valid health response', () => {
    const result = HealthResponseSchema.parse({ status: 'OK' });

    expect(result.status).toBe('OK');
  });
});
