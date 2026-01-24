import { z } from 'zod';

const PublicConfigSchema = z.object({
  NEXT_PUBLIC_API_BASE_URL: z.string().url(),
});

const ServerConfigSchema = z.object({
  API_BASE_URL: z.string().url(),
});

const formatZodError = (error: z.ZodError) => {
  const formatted = error.flatten().fieldErrors as Record<string, string[]>;

  return Object.entries(formatted)
    .map(([field, errors]) => `${field}: ${errors?.join(', ')}`)
    .join('; ');
};

let cachedPublicConfig: { apiBaseUrl: string } | null = null;
let cachedServerConfig: { apiBaseUrl: string } | null = null;

export const getPublicConfig = () => {
  if (cachedPublicConfig) {
    return cachedPublicConfig;
  }

  const result = PublicConfigSchema.safeParse({
    NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL,
  });

  if (!result.success) {
    throw new Error(
      `Invalid public environment configuration: ${formatZodError(result.error)}`,
    );
  }

  cachedPublicConfig = {
    apiBaseUrl: result.data.NEXT_PUBLIC_API_BASE_URL,
  };

  return cachedPublicConfig;
};

export const getServerConfig = () => {
  if (cachedServerConfig) {
    return cachedServerConfig;
  }

  const result = ServerConfigSchema.safeParse({
    API_BASE_URL: process.env.API_BASE_URL,
  });

  if (!result.success) {
    throw new Error(
      `Invalid server environment configuration: ${formatZodError(result.error)}`,
    );
  }

  cachedServerConfig = {
    apiBaseUrl: result.data.API_BASE_URL,
  };

  return cachedServerConfig;
};
