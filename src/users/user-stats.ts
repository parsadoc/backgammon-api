export const appHolders = ['bazaar', 'myket', 'google', 'apple'] as const;
export const devicePlatforms = ['android', 'ios', 'other'] as const;

export type AppHolder = (typeof appHolders)[number];
export type DevicePlatform = (typeof devicePlatforms)[number];

export type UserStatsInput = {
  holder?: string;
  fcm?: string;
  platform?: string;
  appVersion?: string;
  appBuild?: number;
  timeZone?: string;
  utcOffsetMinutes?: number;
  launchId?: string;
};

const launchIdPattern = /^[A-Za-z0-9_-]{8,64}$/;
const iranZones = new Set(['Asia/Tehran', 'Iran', 'IRST', 'IRDT']);

export function normalizeHolder(value?: string | null): AppHolder | undefined {
  const holder = value?.trim().toLowerCase() ?? '';
  return (appHolders as readonly string[]).includes(holder)
    ? (holder as AppHolder)
    : undefined;
}

export function normalizePlatform(
  value?: string | null,
): DevicePlatform | undefined {
  const platform = value?.trim().toLowerCase() ?? '';
  return (devicePlatforms as readonly string[]).includes(platform)
    ? (platform as DevicePlatform)
    : undefined;
}

export function platformFromHolder(
  holder?: string | null,
): DevicePlatform | undefined {
  const store = normalizeHolder(holder);
  if (store === 'apple') return 'ios';
  if (store === 'bazaar' || store === 'myket' || store === 'google') {
    return 'android';
  }
  return undefined;
}

export function normalizeAppVersion(value?: string | null): string | undefined {
  const version = value?.trim().slice(0, 32) ?? '';
  return /^\d+(\.\d+){0,3}$/.test(version) ? version : undefined;
}

export function normalizeAppBuild(value?: number | null): number | undefined {
  if (value == null || !Number.isInteger(value) || value < 0 || value > 1_000_000) {
    return undefined;
  }
  return value;
}

export function normalizeLaunchId(value?: string | null): string | undefined {
  const launchId = value?.trim() ?? '';
  return launchIdPattern.test(launchId) ? launchId : undefined;
}

export function normalizeTimeZone(value?: string | null): string | undefined {
  const zone = value?.trim().slice(0, 64) ?? '';
  return zone || undefined;
}

export function normalizeUtcOffset(value?: number | null): number | undefined {
  if (
    value == null ||
    !Number.isInteger(value) ||
    value < -840 ||
    value > 840
  ) {
    return undefined;
  }
  return value;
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

export function statsFromIran(input: {
  holder?: string;
  timeZone?: string;
  utcOffsetMinutes?: number;
}): boolean | undefined {
  const holder = normalizeHolder(input.holder);
  if (holder === 'bazaar' || holder === 'myket') return true;
  if (input.timeZone || input.utcOffsetMinutes != null) {
    return timezoneIsIran(input.timeZone, input.utcOffsetMinutes);
  }
  return undefined;
}

export function readStatsHints(req: {
  header(name: string): string | undefined;
}): UserStatsInput {
  const build = Number(req.header('x-app-build'));
  const offset = Number(req.header('x-utc-offset'));
  return {
    holder: req.header('x-app-holder') ?? undefined,
    platform: req.header('x-app-platform') ?? undefined,
    appVersion: req.header('x-app-version') ?? undefined,
    appBuild: Number.isInteger(build) ? build : undefined,
    timeZone: req.header('x-time-zone') ?? undefined,
    utcOffsetMinutes: Number.isFinite(offset) ? offset : undefined,
    launchId: req.header('x-app-launch') ?? undefined,
  };
}

export function mergeStats(
  body: UserStatsInput,
  hints: UserStatsInput,
): UserStatsInput {
  return {
    holder: body.holder ?? hints.holder,
    fcm: body.fcm,
    platform: body.platform ?? hints.platform,
    appVersion: body.appVersion ?? hints.appVersion,
    appBuild: body.appBuild ?? hints.appBuild,
    timeZone: body.timeZone ?? hints.timeZone,
    utcOffsetMinutes: body.utcOffsetMinutes ?? hints.utcOffsetMinutes,
    launchId: body.launchId ?? hints.launchId,
  };
}
