import { env } from 'node:process';

// eslint-disable-next-line @typescript-eslint/require-await
export default async function Setup() {
  // set Unit TEST ENV Variables
  Object.assign(env, {
    APP_ENV: 'test:unit',
    ENABLE_SWAGGER: 'false',
  });
}
