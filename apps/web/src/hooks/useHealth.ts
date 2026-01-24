'use client';

import { useEffect, useState } from 'react';

import type { HealthResponse } from '../lib/health.schema';
import {
  getApiBaseUrlFromEnv,
  HealthService,
} from '../services/health.service';

type UseHealthState = {
  data: HealthResponse | null;
  error: Error | null;
  loading: boolean;
};

type UseHealthOptions = {
  apiBaseUrl?: string;
  service?: HealthService;
  serviceFactory?: (apiBaseUrl: string) => HealthService;
};

const defaultState: UseHealthState = {
  data: null,
  error: null,
  loading: true,
};

export const useHealth = (options: UseHealthOptions = {}) => {
  const { apiBaseUrl, service, serviceFactory } = options;
  const [state, setState] = useState<UseHealthState>(defaultState);

  useEffect(() => {
    let isActive = true;

    const run = async () => {
      try {
        const resolvedBaseUrl = apiBaseUrl ?? getApiBaseUrlFromEnv();
        const resolvedService =
          service ??
          serviceFactory?.(resolvedBaseUrl) ??
          new HealthService(resolvedBaseUrl);

        const data = await resolvedService.fetchHealth();
        if (!isActive) return;
        setState({ data, error: null, loading: false });
      } catch (error) {
        if (!isActive) return;
        const err = error instanceof Error ? error : new Error('Unknown error');
        setState({ data: null, error: err, loading: false });
      }
    };

    void run();

    return () => {
      isActive = false;
    };
  }, [apiBaseUrl, service, serviceFactory]);

  return state;
};
