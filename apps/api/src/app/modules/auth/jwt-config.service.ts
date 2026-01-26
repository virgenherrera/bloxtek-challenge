/* istanbul ignore file */
// This file is excluded from test coverage because it only provides static JWT
// configuration for the NestJS JwtModule. The injected AuthConfig is already
// validated and namespaced at application startup through the AppConfigModule
// using Zod schemas. If the AuthConfig schema is violated, the application
// fails to boot, so unit testing this class adds no real value.

import { Injectable } from '@nestjs/common';
import { JwtModuleOptions, JwtOptionsFactory } from '@nestjs/jwt';
import { AuthConfig } from '../../../config';
import { InjectConfig } from '../../decorators';

@Injectable()
export class JwtConfigService implements JwtOptionsFactory {
  constructor(@InjectConfig(AuthConfig) readonly authConfig: AuthConfig) {}

  createJwtOptions(): JwtModuleOptions {
    return {
      secret: this.authConfig.jwtSecret,
      signOptions: {
        expiresIn: this.authConfig.jwtExpiresIn,
      },
    };
  }
}
