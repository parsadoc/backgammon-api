import { Schema } from 'mongoose';
import { v4 as uuidv4 } from 'uuid';

export const userSchemaName = 'users';

export interface UserRecord {
  _id: string;
  /// Public handle friends add each other with, like `bg4821093`.
  username: string;
  name: string;
  deviceID?: string;
  email?: string;
  googleId?: string;
  avatar?: string;
  /// Push token. Stored for stats and notices, not returned to players.
  fcm?: string;
  /// Store the build came from: bazaar, myket, google, or apple.
  holder?: string;
  /// Last known device: android, ios, or other.
  platform?: 'android' | 'ios' | 'other';
  /// App version currently in use, such as `1.3.0`.
  appVersion?: string;
  /// Build number of the version currently in use.
  appBuild?: number;
  /// How many times this player opened the app while signed in.
  launchCount: number;
  /// Launch id already counted. Not returned by the API.
  lastLaunchId?: string;
  /// Device time-zone name, refreshed when the app opens.
  timeZone?: string;
  /// Minutes east of UTC, refreshed when the app opens.
  utcOffsetMinutes?: number;
  /// Set from store or clock. Returned only for admin stats.
  isFromIran?: boolean;
  /// Last online choice: 1, 3, 5, or 0 for any.
  matchLength: number;
  /// Last online choice for the doubling cube.
  cubeAllowed: boolean;
  wins: number;
  losses: number;
  /// Ranked points from online games against players who are not friends.
  rating: number;
  createdAt: Date;
  lastSeenAt: Date;
}

export const UserSchema = new Schema<UserRecord>(
  {
    _id: { type: String, default: () => uuidv4() },
    username: { type: String, unique: true, required: true },
    name: { type: String, required: true },
    deviceID: { type: String, index: true },
    email: { type: String, unique: true, sparse: true, lowercase: true, trim: true },
    googleId: { type: String, unique: true, sparse: true, trim: true },
    avatar: String,
    fcm: String,
    holder: { type: String, index: true },
    platform: { type: String, index: true },
    appVersion: { type: String, index: true },
    appBuild: Number,
    launchCount: { type: Number, default: 0 },
    lastLaunchId: String,
    timeZone: String,
    utcOffsetMinutes: Number,
    isFromIran: Boolean,
    matchLength: { type: Number, default: 0 },
    cubeAllowed: { type: Boolean, default: false },
    wins: { type: Number, default: 0 },
    losses: { type: Number, default: 0 },
    rating: { type: Number, default: 0 },
    createdAt: { type: Date, default: () => new Date() },
    lastSeenAt: { type: Date, default: () => new Date() },
  },
  { _id: false, collection: 'users', versionKey: false },
);

/// A leaderboard row. It is shown to everyone, so it carries no email.
export function toRankedUser(user: UserRecord) {
  return {
    id: String(user._id),
    username: user.username,
    name: user.name,
    avatar: user.avatar ?? '',
    wins: user.wins ?? 0,
    losses: user.losses ?? 0,
    rating: user.rating ?? 0,
  };
}

export function toPublicUser(user: UserRecord) {
  return {
    id: String(user._id),
    username: user.username,
    name: user.name,
    avatar: user.avatar ?? '',
    email: user.email ?? '',
    matchLength: user.matchLength ?? 0,
    cubeAllowed: user.cubeAllowed !== false,
    wins: user.wins ?? 0,
    losses: user.losses ?? 0,
    rating: user.rating ?? 0,
  };
}
