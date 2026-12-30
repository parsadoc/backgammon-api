import { describe, expect, it } from 'vitest';
import { pairId, pairKey } from './friend.schema.js';

describe('friend pair', () => {
  it('sorts both ids the same way regardless of order', () => {
    expect(pairKey('b', 'a')).toEqual(['a', 'b']);
    expect(pairId('b', 'a')).toBe('a:b');
    expect(pairId('a', 'b')).toBe(pairId('b', 'a'));
  });
});
