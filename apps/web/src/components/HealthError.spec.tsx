import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { HealthError } from './HealthError';

describe('HealthError', () => {
  it('renders error message', () => {
    // Arrange
    const message = 'Boom';

    // Act
    render(<HealthError message={message} />);

    // Assert
    expect(screen.getByTestId('health-error')).toHaveTextContent('Boom');
  });
});
