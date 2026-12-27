import { describe, expect, it } from 'vitest';
import { usernameProblem } from './username.js';

describe('usernameProblem', () => {
  it('accepts a normal handle', () => {
    expect(usernameProblem('nima_12')).toBeNull();
  });

  it('rejects reserved names', () => {
    expect(usernameProblem('Admin')).toBe('reserved');
  });

  it('rejects a bad format', () => {
    expect(usernameProblem('1abc')).toBe('invalid');
  });
});
