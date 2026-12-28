import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { randomInt } from 'node:crypto';
import { Model } from 'mongoose';
import { UserRecord, userSchemaName } from './user.schema.js';
import {
  normalizeAppBuild,
  normalizeAppVersion,
  normalizeHolder,
  normalizeLaunchId,
  normalizePlatform,
  normalizeTimeZone,
  normalizeUtcOffset,
  platformFromHolder,
  statsFromIran,
  type UserStatsInput,
} from './user-stats.js';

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

  /// Counts one app open. The same launch id is ignored.
  async rememberLaunch(userID: string, launchId: string): Promise<void> {
    const id = normalizeLaunchId(launchId);
    if (!id) return;
    await this.users.updateOne(
      { _id: userID, lastLaunchId: { $ne: id } },
      { $inc: { launchCount: 1 }, $set: { lastLaunchId: id, lastSeenAt: new Date() } },
    );
  }

  /// Version, token, store, and clock fields used only for stats.
  statsPatch(input: UserStatsInput): Partial<UserRecord> {
    const $set: Partial<UserRecord> = {};
    const holder = normalizeHolder(input.holder);
    if (holder) $set.holder = holder;
    if (input.fcm !== undefined) $set.fcm = input.fcm || undefined;
    const platform =
      normalizePlatform(input.platform) ?? platformFromHolder(holder ?? input.holder);
    if (platform) $set.platform = platform;
    const version = normalizeAppVersion(input.appVersion);
    if (version) $set.appVersion = version;
    const build = normalizeAppBuild(input.appBuild);
    if (build != null) $set.appBuild = build;
    const zone = normalizeTimeZone(input.timeZone);
    if (zone) $set.timeZone = zone;
    const offset = normalizeUtcOffset(input.utcOffsetMinutes);
    if (offset != null) $set.utcOffsetMinutes = offset;
    const fromIran = statsFromIran({
      holder: holder ?? input.holder,
      timeZone: zone ?? input.timeZone,
      utcOffsetMinutes: offset ?? input.utcOffsetMinutes,
    });
    if (fromIran !== undefined) $set.isFromIran = fromIran;
    return $set;
  }

  async rememberStats(userID: string, input: UserStatsInput): Promise<void> {
    const $set = this.statsPatch(input);
    if (Object.keys($set).length > 0) {
      $set.lastSeenAt = new Date();
      await this.users.updateOne({ _id: userID }, { $set });
    }
    if (input.launchId) await this.rememberLaunch(userID, input.launchId);
  }
}
