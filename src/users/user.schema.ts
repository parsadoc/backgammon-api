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
  fcm?: string;
  holder?: string;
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
    holder: String,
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
