import { Request } from 'express';

/// Same hints Shooti Run uses: Bazaar and Myket builds, Tehran time, or a
/// UTC offset of +3:30. Picks the error language only.
export function wantsPersian(req: Request): boolean {
  const holder = String(req.headers['x-app-holder'] ?? '').toLowerCase();
  if (holder === 'bazaar' || holder === 'myket') return true;
  const zone = String(req.headers['x-time-zone'] ?? '');
  if (zone === 'Asia/Tehran' || zone === 'Iran') return true;
  const offset = Number(req.headers['x-utc-offset']);
  if (offset === 210) return true;
  const language = String(req.headers['accept-language'] ?? '');
  return language.startsWith('fa') || holder === '';
}
