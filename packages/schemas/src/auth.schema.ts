import { z } from 'zod';

export const AuthEmailSchema = z
  .string()
  .trim()
  .email()
  .max(254)
  .describe('User email address used for authentication.');

export const AuthNameSchema = z
  .string()
  .trim()
  .min(2)
  .max(100)
  .describe('User display name.');

const PasswordStrengthRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).+$/;

export const AuthPasswordSchema = z
  .string()
  .min(8)
  .max(128)
  .refine((value) => PasswordStrengthRegex.test(value), {
    message:
      'Password must include uppercase, lowercase, number, and special character.',
  })
  .describe('User password with strong complexity requirements.');

export const AuthRegisterRequestSchema = z
  .object({
    email: AuthEmailSchema,
    name: AuthNameSchema,
    password: AuthPasswordSchema,
  })
  .strict()
  .meta({ title: 'AuthRegisterRequestDto' });

export type AuthRegisterRequest = z.infer<typeof AuthRegisterRequestSchema>;

export const AuthLoginRequestSchema = z
  .object({
    email: AuthEmailSchema,
    password: AuthPasswordSchema,
  })
  .strict()
  .meta({ title: 'AuthLoginRequestDto' });

export type AuthLoginRequest = z.infer<typeof AuthLoginRequestSchema>;

export const AuthUserSchema = z
  .object({
    id: z.string().min(1).describe('Unique user identifier.'),
    email: AuthEmailSchema,
    name: AuthNameSchema,
    createdAt: z
      .string()
      .datetime()
      .describe('ISO timestamp for user creation.'),
  })
  .strict()
  .meta({ title: 'AuthUserDto' });

export type AuthUser = z.infer<typeof AuthUserSchema>;

export const AuthTokenSchema = z.string().min(1).describe('JWT access token.');

export const AuthResponseSchema = z
  .object({
    accessToken: AuthTokenSchema,
    user: AuthUserSchema,
  })
  .strict()
  .meta({ title: 'AuthResponseDto' });

export type AuthResponse = z.infer<typeof AuthResponseSchema>;

export const AuthMeResponseSchema = z
  .object({
    user: AuthUserSchema,
  })
  .strict()
  .meta({ title: 'AuthMeResponseDto' });

export type AuthMeResponse = z.infer<typeof AuthMeResponseSchema>;
