import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { HealthCard } from './HealthCard';

describe('HealthCard', () => {
  it('renders health data', () => {
    // Arrange
    const health = {
      status: 'OK' as const,
      appMeta: 'api@1.0.0',
      uptime: '1s',
    };

    // Act
    render(<HealthCard health={health} />);

    // Assert
    expect(screen.getByTestId('health-status')).toHaveTextContent('OK');
    expect(screen.getByTestId('health-meta')).toHaveTextContent('api@1.0.0');
    expect(screen.getByTestId('health-uptime')).toHaveTextContent('1s');
  });
});
