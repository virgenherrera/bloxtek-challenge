import { DynamicModule, Logger, Type } from '@nestjs/common';
import { ConfigModule, getConfigToken, registerAs } from '@nestjs/config';
import { type ZodDto } from 'nestjs-zod';
import { existsSync } from 'node:fs';
import { env } from 'node:process';

import { ROOT_ENV_PATH } from '@packages/constants';
import dotenv from 'dotenv';
import dotenvExpand from 'dotenv-expand';
import { z, ZodError } from 'zod';

type EnvProvider = () => NodeJS.ProcessEnv | Promise<NodeJS.ProcessEnv>;
type ConfigClass = ZodDto;
export type AppConfigModuleOptions = {
  cache?: boolean;
  expandVariables?: boolean;
  isGlobal?: boolean;
  configClasses: [ConfigClass, ...ConfigClass[]];
  envProvider?: EnvProvider;
};

type ResolvedAppConfigOptions = {
  cache: boolean;
  expandVariables: boolean;
  isGlobal: boolean;
  configClasses: [ConfigClass, ...ConfigClass[]];
  envProvider: () => Promise<NodeJS.ProcessEnv>;
};

export class AppConfigModule {
  private static readonly logger = new Logger(AppConfigModule.name);

  static forRoot(options: AppConfigModuleOptions): DynamicModule {
    const resolved = this.resolveOptions(options);
    const configFactories = this.registerConfigFactories(
      resolved.configClasses,
      resolved,
    );
    const configModule = ConfigModule.forRoot({
      cache: resolved.cache,
      expandVariables: resolved.expandVariables,
      isGlobal: resolved.isGlobal,
      load: configFactories,
    });

    this.logger.log(
      `loaded ${resolved.configClasses.length} config namespace${resolved.configClasses.length > 1 ? 's' : ''}`,
    );

    return {
      module: AppConfigModule,
      imports: [configModule],
      exports: [ConfigModule],
    };
  }

  static getToken(cls: Type): string {
    return getConfigToken(cls.name);
  }

  private static resolveOptions(
    options: AppConfigModuleOptions,
  ): ResolvedAppConfigOptions {
    if (!options.configClasses?.length) {
      throw new TypeError(
        'AppConfigModule.forRoot requires at least one config class.',
      );
    }

    // Load the shared repo-level .env once so all apps can read the same values.
    // Example usage (root .env): APP_PORT, API_BASE_URL, WEB_BASE_URL, NEXT_PUBLIC_API_BASE_URL.
    if (existsSync(ROOT_ENV_PATH)) {
      const envResult = dotenv.config({ path: ROOT_ENV_PATH });
      dotenvExpand.expand(envResult);
    }

    const baseProvider = options.envProvider ?? (() => env);
    let cachedEnvSource: Promise<NodeJS.ProcessEnv> | null = null;

    return {
      cache: options.cache ?? false,
      expandVariables: options.expandVariables ?? true,
      isGlobal: options.isGlobal ?? true,
      configClasses: options.configClasses,
      envProvider: () => {
        if (!cachedEnvSource) {
          cachedEnvSource = Promise.resolve(baseProvider());
        }

        return cachedEnvSource;
      },
    };
  }

  private static registerConfigFactories(
    configClasses: ConfigClass[],
    options: ResolvedAppConfigOptions,
  ): ReturnType<typeof registerAs>[] {
    return configClasses.map((configClass) =>
      this.createConfigFactory(configClass, options),
    );
  }

  private static createConfigFactory<T extends ConfigClass>(
    classConstructor: T,
    options: ResolvedAppConfigOptions,
  ) {
    const configFactory = registerAs(classConstructor.name, async () => {
      const resolvedEnvironment = await options.envProvider();
      if (!('isZodDto' in classConstructor) || !classConstructor.isZodDto) {
        throw new TypeError(
          `Configuration class "${classConstructor.name}" must be a nestjs-zod DTO.`,
        );
      }

      const schema = classConstructor.schema as z.ZodTypeAny;

      if (typeof schema.safeParse !== 'function') {
        throw new TypeError(
          `Configuration class "${classConstructor.name}" must use a zod schema that supports safeParse.`,
        );
      }

      const result = schema.safeParse(resolvedEnvironment);

      if (!result.success) {
        this.buildValidationError(classConstructor, result.error);
      }

      const instance = result.data;

      Object.seal(instance);
      Object.freeze(instance);

      return instance;
    });

    return configFactory;
  }

  private static buildValidationError(
    classConstructor: ConfigClass,
    error: ZodError,
  ): never {
    const title = `Configuration validation error(s) in class "${classConstructor.name}"`;
    const body = z.prettifyError(error);
    const footer =
      'Verify the values provided via environment variables or your .env file.';

    throw new TypeError(`${title}\n${body}\n${footer}`);
  }
}
