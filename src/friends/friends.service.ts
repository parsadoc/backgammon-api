import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { toPublicUser, UserRecord, userSchemaName } from '../users/user.schema.js';
import {
  friendSchemaName,
  FriendshipRecord,
  pairId,
  pairKey,
} from './friend.schema.js';

export type FriendError =
  | 'self'
  | 'notFound'
  | 'alreadyFriends'
  | 'notFriends';

@Injectable()
export class FriendsService implements OnModuleInit {
  constructor(
    @InjectModel(friendSchemaName)
    private readonly friendships: Model<FriendshipRecord>,
    @InjectModel(userSchemaName) private readonly users: Model<UserRecord>,
  ) {}

  async onModuleInit() {
    await this.ensureIndexes();
  }

  /// Adds a friend at once. When they asked first, this accepts their request.
  async add(
    me: string,
    username: string,
  ): Promise<{ friend: ReturnType<typeof toPublicUser> } | FriendError> {
    const other = await this.users.findOne({
      username: username.trim().toLowerCase(),
    });
    if (!other) return 'notFound';
    if (String(other._id) === me) return 'self';
    const otherID = String(other._id);
    const users = pairKey(me, otherID);
    const pair = pairId(me, otherID);
    const existing = await this.friendships.findOne({
      $or: [{ pair }, { users }],
    });
    if (existing?.status === 'accepted') return 'alreadyFriends';
    if (existing) {
      existing.status = 'accepted';
      existing.pair = pair;
      await existing.save();
    } else {
      try {
        await this.friendships.create({
          users,
          pair,
          requestedBy: me,
          status: 'accepted',
        });
      } catch (error) {
        if (!isDuplicate(error)) throw error;
        return 'alreadyFriends';
      }
    }
    return { friend: toPublicUser(other) };
  }

  async remove(me: string, otherID: string): Promise<boolean> {
    const result = await this.friendships.deleteOne({
      $or: [{ pair: pairId(me, otherID) }, { users: pairKey(me, otherID) }],
    });
    return result.deletedCount > 0;
  }

  async friendIds(me: string): Promise<string[]> {
    const rows = await this.friendships.find({ users: me, status: 'accepted' });
    return rows.map((row) => row.users.find((id) => id !== me)!);
  }

  async areFriends(a: string, b: string): Promise<boolean> {
    return Boolean(
      await this.friendships.exists({
        $or: [{ pair: pairId(a, b) }, { users: pairKey(a, b) }],
        status: 'accepted',
      }),
    );
  }

  async list(me: string) {
    const ids = await this.friendIds(me);
    const users = await this.users.find({ _id: { $in: ids } });
    return users
      .map(toPublicUser)
      .sort((a, b) => a.name.localeCompare(b.name));
  }

  /// The old unique index sat on the id array, so Mongo treated each player
  /// as unique and a second friendship for that player failed.
  private async ensureIndexes() {
    const col = this.friendships.collection;
    const indexes = await col.indexes();
    const usersIndex = indexes.find((index) => index.name === 'users_1');
    if (usersIndex?.unique) await col.dropIndex('users_1');
    const missing = await this.friendships.find({
      $or: [{ pair: { $exists: false } }, { pair: '' }],
    });
    for (const row of missing) {
      row.pair = [...row.users].sort().join(':');
      await row.save();
    }
    await this.friendships.syncIndexes();
  }
}

function isDuplicate(error: unknown) {
  return Boolean(
    error &&
      typeof error === 'object' &&
      'code' in error &&
      (error as { code?: number }).code === 11000,
  );
}
