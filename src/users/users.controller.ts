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
import { toPublicUser, toRankedUser } from './user.schema.js';
import { matchLengths, UsersService } from './users.service.js';
import { normalizeUsername, usernameProblem } from './username.js';

function allowedAvatar(value: string) {
  if (value.startsWith('https://') && value.length <= 500) return true;
  return (
    /^data:image\/(jpeg|jpg|png|webp);base64,[A-Za-z0-9+/]+=*$/.test(value) &&
    value.length <= 180000
  );
}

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

  @Get('top')
  async top(): Promise<SR> {
    const users = await this.users.top();
    return ok(users.map(toRankedUser));
  }

  /// Name, push token, and the saved online match choice.
  @Put('me')
  async update(@Req() req: AuthedRequest, @Body() body: UpdateMeDto): Promise<SR> {
    const user = await this.users.byId(req.user!.userID);
    if (!user) return fail(errorText('userNotFound', wantsPersian(req)), 'not_found');
    const name = body.name?.trim();
    if (name) user.name = name;
    if (body.username !== undefined) {
      const problem = usernameProblem(body.username);
      if (problem === 'invalid') {
        return fail(errorText('usernameInvalid', wantsPersian(req)));
      }
      if (problem === 'reserved') {
        return fail(errorText('usernameReserved', wantsPersian(req)));
      }
      const username = normalizeUsername(body.username);
      const taken = await this.users.byUsername(username);
      if (taken && String(taken._id) !== String(user._id)) {
        return fail(errorText('usernameTaken', wantsPersian(req)), 'exists');
      }
      user.username = username;
    }
    Object.assign(user, this.users.statsPatch(body));
    if (body.matchLength !== undefined) {
      const length = Number(body.matchLength);
      if (!(matchLengths as readonly number[]).includes(length)) {
        return fail(errorText('badMatchLength', wantsPersian(req)));
      }
      user.matchLength = length;
    }
    if (body.cubeAllowed !== undefined) user.cubeAllowed = body.cubeAllowed === true;
    if (body.avatar !== undefined) {
      const avatar = body.avatar.trim();
      if (avatar && !allowedAvatar(avatar)) {
        return fail(errorText('avatarInvalid', wantsPersian(req)));
      }
      user.avatar = avatar || undefined;
    }
    user.lastSeenAt = new Date();
    await user.save();
    if (body.launchId) {
      await this.users.rememberLaunch(String(user._id), body.launchId);
    }
    return ok(toPublicUser(user));
  }
}
