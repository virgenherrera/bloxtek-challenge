import {
  Body,
  Controller,
  Get,
  Logger,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiConflictResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { ZodResponse } from 'nestjs-zod';
import { Request } from 'express';

import {
  AuthLoginRequestDto,
  AuthMeResponseDto,
  AuthRegisterRequestDto,
  AuthResponseDto,
} from '../../dto';
import { JwtAuthGuard } from './jwt-auth.guard';
import { AuthService } from './auth.service';
import { AuthTokenPayload } from './auth.types';

type AuthenticatedRequest = Request & { user?: AuthTokenPayload };

@Controller('auth')
@ApiTags('auth')
export class AuthController {
  private readonly logger = new Logger(AuthController.name);

  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @ApiOperation({
    summary: 'Register a new user',
    description: 'Creates a new user and returns an access token.',
  })
  @ApiConflictResponse({
    description: 'Returned when the email address is already registered.',
  })
  @ZodResponse({
    status: 201,
    description: 'User registered successfully.',
    type: AuthResponseDto,
  })
  async register(
    @Body() payload: AuthRegisterRequestDto,
  ): Promise<AuthResponseDto> {
    this.logger.log(`Registering user ${payload.email}`);

    return this.authService.register(payload);
  }

  @Post('login')
  @ApiOperation({
    summary: 'Authenticate an existing user',
    description: 'Validates credentials and returns an access token.',
  })
  @ApiUnauthorizedResponse({
    description: 'Returned when the credentials are invalid.',
  })
  @ZodResponse({
    status: 200,
    description: 'User authenticated successfully.',
    type: AuthResponseDto,
  })
  async login(@Body() payload: AuthLoginRequestDto): Promise<AuthResponseDto> {
    this.logger.log(`Authenticating user ${payload.email}`);

    return this.authService.login(payload);
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Retrieve the authenticated user',
    description: 'Returns the user profile for the authenticated token.',
  })
  @ApiUnauthorizedResponse({
    description: 'Returned when the token is missing or invalid.',
  })
  @ZodResponse({
    status: 200,
    description: 'Authenticated user profile retrieved.',
    type: AuthMeResponseDto,
  })
  async me(@Req() request: AuthenticatedRequest): Promise<AuthMeResponseDto> {
    this.logger.log(`Fetching authenticated user profile`);
    const userId = request.user?.sub ?? '';
    const user = await this.authService.getMe(userId);

    return { user };
  }
}
