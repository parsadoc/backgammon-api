import dotenv from 'dotenv';

dotenv.config();

export const environment = {
  port: Number(process.env.PORT) || 4020,
  nodeEnv: process.env.NODE_ENV,
  jwtSecret: process.env.JWT_SECRET || 'backgammon-dev-secret',
  mongoDBUrl:
    process.env.MONGODB_URL || 'mongodb://127.0.0.1:27017/backgammon',
  firebaseServiceAccountPath: process.env.FIREBASE_SERVICE_ACCOUNT_PATH,
  firebaseServiceAccountJson: process.env.FIREBASE_SERVICE_ACCOUNT_JSON,

  /// Seconds a player has for one decision: roll, move, or answer a double.
  turnSeconds: Number(process.env.TURN_SECONDS) || 60,
  /// Seconds a dropped player has to come back before losing the match.
  reconnectSeconds: Number(process.env.RECONNECT_SECONDS) || 60,
  /// Pause before a blocked turn passes by itself.
  autoPassMs: 1400,
  /// Seconds an invite stays open.
  inviteSeconds: 30,
};
