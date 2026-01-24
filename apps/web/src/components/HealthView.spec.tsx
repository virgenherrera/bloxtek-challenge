import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { HealthView } from './HealthView';

const useHealthMock = vi.hoisted(() => vi.fn());

vi.mock('../hooks/useHealth', () => ({
  useHealth: useHealthMock,
}));

describe('HealthView', () => {
  it('renders loader when loading', () => {
    // Arrange
    useHealthMock.mockReturnValue({ data: null, error: null, loading: true });

    // Act
    render(<HealthView />);

    // Assert
    expect(screen.getByLabelText('Loading health')).toBeInTheDocument();
  });

  it('renders error message when error exists', () => {
    // Arrange
    useHealthMock.mockReturnValue({
      data: null,
      error: new Error('Nope'),
      loading: false,
    });

    // Act
    render(<HealthView />);

    // Assert
    expect(screen.getByTestId('health-error')).toHaveTextContent('Nope');
  });

  it('renders health card when data exists', () => {
    // Arrange
    useHealthMock.mockReturnValue({
      data: { status: 'OK', appMeta: 'api@1.0.0', uptime: '1s' },
      error: null,
      loading: false,
    });

    // Act
    render(<HealthView />);

    // Assert
    expect(screen.getByTestId('health-status')).toHaveTextContent('OK');
  });

  it('renders fallback when no data is returned', () => {
    useHealthMock.mockReturnValue({
      data: null,
      error: null,
      loading: false,
    });

    render(<HealthView />);

    expect(screen.getByTestId('health-error')).toHaveTextContent(
      'No health data',
    );
  });
});
