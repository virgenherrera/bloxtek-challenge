/** @jest-config-loader ts-node */
/** @jest-config-loader-options {"transpileOnly": true} */

/*
 * For a detailed explanation regarding each configuration property and type check visit:
 * https://jestjs.io/docs/en/configuration.html
 */
import type { Config } from 'jest';

import { JestConfig } from './jest.config';

export class JestIntegrationConfig extends JestConfig implements Config {
  override rootDir = '.';
  override coverageDirectory = '<rootDir>/../../coverage/api/integration';
  override coverageThreshold = {
    global: { branches: 55, functions: 100, lines: 85, statements: 85 },
  };
  override globalSetup = '<rootDir>/test/utils/integration.setup.ts';
  override testRegex = 'test/.*\\.integration-spec\\.ts$';
}

const jestIntegrationConfig = new JestIntegrationConfig();

export default jestIntegrationConfig;
