import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { IsString, MinLength } from 'class-validator';
import { AuthGuard } from '../auth/auth.guard.js';
import type { AuthedRequest } from '../auth/auth.guard.js';
import { wantsPersian } from '../common/persian.js';
import { fail, ok, SR } from '../common/server-response.js';
import { errorText } from '../const/error-messages.js';
import { FriendError, FriendsService } from './friends.service.js';

class AddFriendDto {
  @IsString()
  @MinLength(1)
  username: string;
}

/// The socket pushes the fresh list after `friends:refresh`.
@Controller('friends')
@UseGuards(AuthGuard)
export class FriendsController {
  constructor(private readonly friends: FriendsService) {}

  @Get()
  async list(@Req() req: AuthedRequest): Promise<SR> {
    return ok(await this.friends.list(req.user!.userID));
  }

  @Post()
  async add(@Req() req: AuthedRequest, @Body() body: AddFriendDto): Promise<SR> {
    const persian = wantsPersian(req);
    const result = await this.friends.add(req.user!.userID, body.username);
    if (typeof result === 'string') return failFor(result, persian);
    return ok(result.friend);
  }

  @Delete(':id')
  async remove(@Req() req: AuthedRequest, @Param('id') id: string): Promise<SR> {
    const removed = await this.friends.remove(req.user!.userID, id);
    if (!removed) return fail(errorText('notFriends', wantsPersian(req)), 'not_found');
    return ok({ removed: true });
  }
}

function failFor(error: FriendError, persian: boolean): SR {
  switch (error) {
    case 'notFound':
      return fail(errorText('usernameNotFound', persian), 'not_found');
    case 'self':
      return fail(errorText('friendSelf', persian));
    case 'alreadyFriends':
      return fail(errorText('alreadyFriends', persian), 'exists');
    case 'notFriends':
      return fail(errorText('notFriends', persian), 'not_found');
  }
}
