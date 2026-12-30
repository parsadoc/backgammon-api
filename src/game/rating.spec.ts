import { ratingChange } from './rating.js';

const left = { reason: 'left' as const, loserRating: 40, loserSteps: 20, farAhead: false };

describe('ratingChange', () => {
  it('moves 12 points for a match played to the end', () => {
    expect(ratingChange({ ...left, reason: 'played', farAhead: true })).toEqual({
      gain: 12,
      loss: 12,
    });
  });

  it('gives 8 and takes 12 when a player walks out', () => {
    expect(ratingChange(left)).toEqual({ gain: 8, loss: 12 });
    expect(ratingChange({ ...left, reason: 'timeout' })).toEqual({ gain: 8, loss: 12 });
  });

  it('gives all 12 to a winner who was far ahead', () => {
    expect(ratingChange({ ...left, farAhead: true })).toEqual({ gain: 12, loss: 12 });
  });

  it('moves 5 points when the loser never moved', () => {
    expect(ratingChange({ ...left, loserSteps: 0 })).toEqual({ gain: 5, loss: 5 });
  });

  it('gives nothing for a newcomer who leaves early', () => {
    const newcomer = { ...left, loserRating: 5 };
    expect(ratingChange({ ...newcomer, loserSteps: 0 })).toEqual({ gain: 0, loss: 5 });
    expect(ratingChange({ ...newcomer, loserSteps: 4 })).toEqual({ gain: 0, loss: 12 });
    expect(ratingChange(newcomer)).toEqual({ gain: 8, loss: 12 });
    expect(ratingChange({ ...left, loserRating: 6, loserSteps: 4 })).toEqual({
      gain: 8,
      loss: 12,
    });
  });
});
