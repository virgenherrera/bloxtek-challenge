'use client';

import { useHealth } from '../hooks/useHealth';

import { HealthCard } from './HealthCard';
import { HealthError } from './HealthError';
import { HealthLoader } from './HealthLoader';

export function HealthView() {
  const { data, error, loading } = useHealth();

  if (loading) {
    return <HealthLoader />;
  }

  if (error) {
    return <HealthError message={error.message} />;
  }

  if (!data) {
    return <HealthError message="No health data" />;
  }

  return <HealthCard health={data} />;
}
