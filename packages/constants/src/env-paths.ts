import { join, resolve } from 'node:path';

export const ROOT_DIR = resolve(__dirname, '..', '..', '..');
export const ROOT_ENV_PATH = join(ROOT_DIR, '.env');
