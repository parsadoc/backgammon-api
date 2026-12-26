import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { toPublicUser, UserRecord, userSchemaName } from '../users/user.schema.js';
import {
  friendSchemaName,
  FriendshipRecord,
  pairKey,
} from './friend.schema.js';

export type FriendError =
  | 'self'
  | 'notFound'
  | 'alreadyFriends'
  | 'notFriends';

@Injectable()
export class FriendsService {
  constructor(
    @InjectModel(friendSchemaName)
    private readonly friendships: Model<FriendshipRecord>,
    @InjectModel(userSchemaName) private readonly users: Model<UserRecord>,
  ) {}

  /// Adds a friend at once. When they asked first, this accepts their request.
  async add(
    me: string,
    username: string,
  ): Promise<{ friend: ReturnType<typeof toPublicUser> } | FriendError> {
    const other = await this.users.findOne({
      username: username.trim().toLowerCase(),
    });
    if (!other) return 'notFound';
    if (other._id === me) return 'self';
    const users = pairKey(me, other._id);
    const existing = await this.friendships.findOne({ users });
    if (existing?.status === 'accepted') return 'alreadyFriends';
    if (existing) {
      existing.status = 'accepted';
      await existing.save();
    } else {
      await this.friendships.create({ users, requestedBy: me, status: 'accepted' });
    }
    return { friend: toPublicUser(other) };
  }

  async remove(me: string, otherID: string): Promise<boolean> {
    const result = await this.friendships.deleteOne({ users: pairKey(me, otherID) });
    return result.deletedCount > 0;
  }

  async friendIds(me: string): Promise<string[]> {
    const rows = await this.friendships.find({ users: me, status: 'accepted' });
    return rows.map((row) => row.users.find((id) => id !== me)!);
  }

  async areFriends(a: string, b: string): Promise<boolean> {
    return Boolean(
      await this.friendships.exists({ users: pairKey(a, b), status: 'accepted' }),
    );
  }

  async list(me: string) {
    const ids = await this.friendIds(me);
    const users = await this.users.find({ _id: { $in: ids } });
    return users
      .map(toPublicUser)
      .sort((a, b) => a.name.localeCompare(b.name));
  }
}
