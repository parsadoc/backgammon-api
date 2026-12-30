import type { EndReason } from './match-room.js';

/// Checker steps, about three turns, during which the match has only started.
const openingSteps = 6;

/// Walking out early below this rating earns the opponent nothing, so throwaway
/// accounts cannot be used to farm rating.
const newcomerRating = 6;

/// What the winner gains and the loser loses when a match ends.
export function ratingChange(end: {
  reason: EndReason;
  loserRating: number;
  loserSteps: number;
  farAhead: boolean;
}): { gain: number; loss: number } {
  const abandoned = end.reason === 'left' || end.reason === 'timeout';
  if (!abandoned) return { gain: 12, loss: 12 };

  const idle = end.loserSteps === 0;
  const loss = idle ? 5 : 12;
  if (end.loserSteps < openingSteps && end.loserRating < newcomerRating) {
    return { gain: 0, loss };
  }
  return { gain: idle ? 5 : end.farAhead ? 12 : 8, loss };
}
