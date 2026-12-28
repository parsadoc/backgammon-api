import { describe, expect, it } from 'vitest';
import {
  mergeStats,
  normalizeAppVersion,
  normalizeLaunchId,
  platformFromHolder,
  statsFromIran,
} from './user-stats.js';

describe('user stats fields', () => {
  it('keeps a dotted app version and drops junk', () => {
    expect(normalizeAppVersion('1.4.2')).toBe('1.4.2');
    expect(normalizeAppVersion('beta')).toBeUndefined();
  });

  it('reads Android from the store and iOS from Apple', () => {
    expect(platformFromHolder('bazaar')).toBe('android');
    expect(platformFromHolder('apple')).toBe('ios');
  });

  it('accepts a launch id and marks Bazaar as Iran', () => {
    expect(normalizeLaunchId('launch-aaaa')).toBe('launch-aaaa');
    expect(normalizeLaunchId('bad')).toBeUndefined();
    expect(statsFromIran({ holder: 'myket' })).toBe(true);
  });

  it('lets the body override request headers', () => {
    expect(
      mergeStats(
        { appVersion: '2.0.0', holder: 'google' },
        { appVersion: '1.0.0', holder: 'apple', launchId: 'launch-bbbb' },
      ),
    ).toMatchObject({
      appVersion: '2.0.0',
      holder: 'google',
      launchId: 'launch-bbbb',
    });
  });
});
