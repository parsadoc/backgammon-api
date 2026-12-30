import { Schema } from "mongoose";
import { v4 as uuidv4 } from "uuid";

export const friendSchemaName = "friendships";

/// One row per pair. `users` holds both ids sorted. `pair` is those ids
/// joined, because a unique index on the array would treat each id as unique.
export interface FriendshipRecord {
  _id: string;
  users: string[];
  pair: string;
  requestedBy: string;
  status: "pending" | "accepted";
  createdAt: Date;
}

export const FriendshipSchema = new Schema<FriendshipRecord>(
  {
    _id: { type: String, default: () => uuidv4() },
    users: { type: [String], required: true },
    pair: { type: String, required: true },
    requestedBy: { type: String, required: true },
    status: { type: String, enum: ["pending", "accepted"], default: "pending" },
    createdAt: { type: Date, default: () => new Date() },
  },
  { _id: false, collection: "friendships", versionKey: false },
);

FriendshipSchema.index({ users: 1 });
FriendshipSchema.index({ pair: 1 }, { unique: true });

export function pairKey(a: string, b: string): string[] {
  return [a, b].sort();
}

export function pairId(a: string, b: string): string {
  return pairKey(a, b).join(":");
}
