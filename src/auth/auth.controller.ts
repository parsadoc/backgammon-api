import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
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
  async device(@Body() body: DeviceLoginDto): Promise<SR> {
    return ok(await this.auth.deviceLogin(body));
  }

  @Post('email')
  async email(@Body() body: EmailLoginDto): Promise<SR> {
    return ok(await this.auth.emailLogin(body));
  }

  @Post('link-email')
  @UseGuards(AuthGuard)
  async link(@Req() req: AuthedRequest, @Body() body: EmailLoginDto): Promise<SR> {
    const session = await this.auth.linkEmail(req.user!.userID, body);
    if (!session) return fail(errorText('userNotFound', wantsPersian(req)), 'not_found');
    return ok(session);
  }
}
