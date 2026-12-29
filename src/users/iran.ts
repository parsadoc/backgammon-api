const iranZones = new Set(['Asia/Tehran', 'Iran', 'IRST', 'IRDT']);

export function holderIsBazaar(holder?: string): boolean {
  const value = holder?.trim().toLowerCase();
  return value === 'bazaar' || value === 'myket';
}

export function timezoneIsIran(
  timeZone?: string,
  utcOffsetMinutes?: number,
): boolean {
  const zone = timeZone?.trim() ?? '';
  if (iranZones.has(zone)) return true;
  const upper = zone.toUpperCase();
  if (upper.includes('TEHRAN') || upper === 'IR') return true;
  return utcOffsetMinutes === 210 || utcOffsetMinutes === 270;
}

export function countryIsIran(country?: string): boolean {
  return country?.trim().toUpperCase() === 'IR';
}

export function isPublicIp(ip?: string): boolean {
  const value = ip?.trim().replace(/^::ffff:/, '') ?? '';
  if (!value || value === '::1' || value === '127.0.0.1') return false;
  if (value.startsWith('10.') || value.startsWith('192.168.')) return false;
  const second = Number(value.split('.')[1]);
  if (value.startsWith('172.') && second >= 16 && second <= 31) return false;
  return true;
}

const countryCache = new Map<string, string>();

export async function ipCountry(ip?: string): Promise<string | undefined> {
  if (!isPublicIp(ip)) return undefined;
  const key = ip!.trim().replace(/^::ffff:/, '');
  const cached = countryCache.get(key);
  if (cached) return cached;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 1200);
  try {
    const response = await fetch(
      `http://ip-api.com/json/${encodeURIComponent(key)}?fields=countryCode`,
      { signal: controller.signal },
    );
    if (!response.ok) return undefined;
    const body = (await response.json()) as { countryCode?: string };
    const code = body.countryCode?.trim().toUpperCase();
    if (!code) return undefined;
    countryCache.set(key, code);
    return code;
  } catch {
    return undefined;
  } finally {
    clearTimeout(timer);
  }
}

export function readClientHints(req: {
  header(name: string): string | undefined;
  ip?: string;
  socket: { remoteAddress?: string };
}): {
  ip?: string;
  countryCode?: string;
  holder?: string;
  timeZone?: string;
  utcOffsetMinutes?: number;
} {
  const forwarded = req.header('x-forwarded-for')?.split(',')[0]?.trim();
  const offset = Number(req.header('x-utc-offset'));
  return {
    ip: forwarded || req.ip || req.socket.remoteAddress,
    countryCode:
      req.header('cf-ipcountry') ?? req.header('x-country-code') ?? undefined,
    holder: req.header('x-app-holder') ?? undefined,
    timeZone: req.header('x-time-zone') ?? undefined,
    utcOffsetMinutes: Number.isFinite(offset) ? offset : undefined,
  };
}

export async function playerIsFromIran(input: {
  holder?: string;
  timeZone?: string;
  utcOffsetMinutes?: number;
  countryCode?: string;
  ip?: string;
}): Promise<boolean> {
  if (holderIsBazaar(input.holder)) return true;
  if (timezoneIsIran(input.timeZone, input.utcOffsetMinutes)) return true;
  if (countryIsIran(input.countryCode)) return true;
  const country = await ipCountry(input.ip);
  return countryIsIran(country);
}

/// Opaque splash mark. 3 means the player is in Iran.
export function regionMark(fromIran: boolean): number {
  return fromIran ? 3 : 8;
}
