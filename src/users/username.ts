const reserved = new Set([
  'admin',
  'administrator',
  'system',
  'support',
  'moderator',
  'mod',
  'root',
  'backgammon',
  'official',
  'help',
  'null',
  'undefined',
  'guest',
  'google',
  'api',
  'server',
  'owner',
  'staff',
]);

export function normalizeUsername(raw: string) {
  return raw.trim().toLowerCase();
}

/// Letters, digits, underscore. Starts with a letter. 3 to 20 characters.
export function usernameProblem(raw: string): 'invalid' | 'reserved' | null {
  const username = normalizeUsername(raw);
  if (!/^[a-z][a-z0-9_]{2,19}$/.test(username)) return 'invalid';
  if (reserved.has(username)) return 'reserved';
  return null;
}
