import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { existsSync } = require('node:fs');
const dotenv = require('dotenv');
const dotenvExpand = require('dotenv-expand');
const { ROOT_ENV_PATH } = require('@packages/constants');

if (existsSync(ROOT_ENV_PATH)) {
  const envResult = dotenv.config({ path: ROOT_ENV_PATH });
  dotenvExpand.expand(envResult);
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  env: {
    NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL,
  },
};

export default nextConfig;
