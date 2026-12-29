import { describe, expect, it } from 'vitest';
import {
  holderIsBazaar,
  playerIsFromIran,
  regionMark,
  timezoneIsIran,
} from './iran.js';

describe('Iran detection', () => {
  it('treats Bazaar and Myket as Iran', () => {
    expect(holderIsBazaar('bazaar')).toBe(true);
    expect(holderIsBazaar('myket')).toBe(true);
    expect(holderIsBazaar('google')).toBe(false);
  });

  it('reads Tehran time and the +3:30 offset', () => {
    expect(timezoneIsIran('Asia/Tehran')).toBe(true);
    expect(timezoneIsIran('IRST')).toBe(true);
    expect(timezoneIsIran('UTC', 210)).toBe(true);
    expect(timezoneIsIran('UTC', 0)).toBe(false);
  });

  it('marks splash 3 for Iran and 8 otherwise', async () => {
    expect(regionMark(true)).toBe(3);
    expect(regionMark(false)).toBe(8);
    expect(
      await playerIsFromIran({ holder: 'google', timeZone: 'Asia/Tehran' }),
    ).toBe(true);
    expect(
      await playerIsFromIran({ holder: 'apple', timeZone: 'America/New_York' }),
    ).toBe(false);
  });
});
