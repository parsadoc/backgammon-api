import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { randomInt } from 'node:crypto';
import { Model } from 'mongoose';
import { UserRecord, userSchemaName } from './user.schema.js';

export const matchLengths = [0, 1, 3, 5] as const;

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(userSchemaName) readonly users: Model<UserRecord>,
  ) {}

  byId(id: string) {
    return this.users.findById(id);
  }

  byIds(ids: string[]) {
    return this.users.find({ _id: { $in: ids } });
  }

  /// Players with ranked points, best first; wins break ties.
  top(limit = 50) {
    return this.users
      .find({ rating: { $gt: 0 } })
      .sort({ rating: -1, wins: -1 })
      .limit(limit);
  }

  byUsername(username: string) {
    return this.users.findOne({ username: username.trim().toLowerCase() });
  }

  /// `bg` and seven digits, unique across players.
  async freshUsername(): Promise<string> {
    for (let attempt = 0; attempt < 50; attempt++) {
      const username = `bg${randomInt(1_000_000, 10_000_000)}`;
      if (!(await this.users.exists({ username }))) return username;
    }
    throw new Error('Could not find a free username');
  }

  async touch(id: string) {
    await this.users.updateOne({ _id: id }, { $set: { lastSeenAt: new Date() } });
  }
}
