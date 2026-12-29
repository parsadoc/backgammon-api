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

  /// Seconds to throw the dice before the server throws them.
  rollSeconds: Number(process.env.ROLL_SECONDS) || 40,
  /// Seconds to move or answer a double before losing the match.
  turnSeconds: Number(process.env.TURN_SECONDS) || 60,
  /// Seconds a player is gone before the opponent is told and may cancel.
  awayNoticeSeconds: 10,
  /// Seconds after which a match with a missing player is cancelled.
  awayLimitSeconds: Number(process.env.AWAY_LIMIT_SECONDS) || 600,
  /// Pause before a blocked turn passes by itself.
  autoPassMs: 1400,
  /// Seconds an invite stays open.
  inviteSeconds: 30,
  /// Seconds between two game requests to the same offline friend.
  askAgainSeconds: 60,
  /// Seconds an offline friend has to open the app after being asked.
  askSeconds: 600,
};
