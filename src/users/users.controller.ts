import {
  Body,
  Controller,
  Get,
  Put,
  Req,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '../auth/auth.guard.js';
import type { AuthedRequest } from '../auth/auth.guard.js';
import { wantsPersian } from '../common/persian.js';
import { fail, ok, SR } from '../common/server-response.js';
import { errorText } from '../const/error-messages.js';
import { UpdateMeDto } from '../auth/auth.dto.js';
import { toPublicUser } from './user.schema.js';
import { matchLengths, UsersService } from './users.service.js';

@Controller('users')
@UseGuards(AuthGuard)
export class UsersController {
  constructor(private readonly users: UsersService) {}

  @Get('me')
  async me(@Req() req: AuthedRequest): Promise<SR> {
    const user = await this.users.byId(req.user!.userID);
    if (!user) return fail(errorText('userNotFound', wantsPersian(req)), 'not_found');
    return ok(toPublicUser(user));
  }

  /// Name, push token, and the saved online match choice.
  @Put('me')
  async update(@Req() req: AuthedRequest, @Body() body: UpdateMeDto): Promise<SR> {
    const user = await this.users.byId(req.user!.userID);
    if (!user) return fail(errorText('userNotFound', wantsPersian(req)), 'not_found');
    const name = body.name?.trim();
    if (name) user.name = name;
    if (body.fcm !== undefined) user.fcm = body.fcm || undefined;
    if (body.matchLength !== undefined) {
      const length = Number(body.matchLength);
      if (!(matchLengths as readonly number[]).includes(length)) {
        return fail(errorText('badMatchLength', wantsPersian(req)));
      }
      user.matchLength = length;
    }
    user.lastSeenAt = new Date();
    await user.save();
    return ok(toPublicUser(user));
  }
}
