import { env } from 'node:process';

// eslint-disable-next-line @typescript-eslint/require-await
export default async function Setup() {
  // set Integration TEST ENV Variables
  Object.assign(env, {
    APP_PORT: '0',
    APP_ENV: 'test:integration',
    ENABLE_SWAGGER: 'false',
  });
}
