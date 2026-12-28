import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import type { Request } from 'express';
import { wantsPersian } from '../common/persian.js';
import { fail, ok, SR } from '../common/server-response.js';
import { errorText } from '../const/error-messages.js';
import { DeviceLoginDto, EmailLoginDto } from './auth.dto.js';
import { AuthGuard } from './auth.guard.js';
import type { AuthedRequest } from './auth.guard.js';
import { AuthService } from './auth.service.js';

@Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @Post('device')
  async device(@Req() req: Request, @Body() body: DeviceLoginDto): Promise<SR> {
    return ok(await this.auth.deviceLogin(body, this.auth.statsHints(req)));
  }

  @Post('email')
  async email(@Req() req: Request, @Body() body: EmailLoginDto): Promise<SR> {
    return ok(await this.auth.emailLogin(body, this.auth.statsHints(req)));
  }

  @Post('link-email')
  @UseGuards(AuthGuard)
  async link(@Req() req: AuthedRequest, @Body() body: EmailLoginDto): Promise<SR> {
    const session = await this.auth.linkEmail(
      req.user!.userID,
      body,
      this.auth.statsHints(req),
    );
    if (!session) return fail(errorText('userNotFound', wantsPersian(req)), 'not_found');
    return ok(session);
  }
}
