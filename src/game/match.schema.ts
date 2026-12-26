import { Schema } from 'mongoose';
import { v4 as uuidv4 } from 'uuid';

export const matchSchemaName = 'matches';

/// Finished matches, for history and stats.
export interface MatchRecord {
  _id: string;
  players: { userID: string; seat: 'white' | 'black' }[];
  matchPoints: number;
  scores: number[];
  winner: string;
  reason: 'played' | 'resign' | 'timeout' | 'left';
  startedAt: Date;
  endedAt: Date;
}

export const MatchSchema = new Schema<MatchRecord>(
  {
    _id: { type: String, default: () => uuidv4() },
    players: [{ _id: false, userID: String, seat: String }],
    matchPoints: Number,
    scores: [Number],
    winner: String,
    reason: String,
    startedAt: Date,
    endedAt: { type: Date, default: () => new Date() },
  },
  { _id: false, collection: 'matches', versionKey: false },
);
