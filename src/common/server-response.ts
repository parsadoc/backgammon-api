export type SRStatus =
  | 'successful'
  | 'error'
  | 'not_found'
  | 'session_expired'
  | 'exists';

/// Body every route returns, same shape as the Shooti Run API.
export interface SR {
  status?: SRStatus;
  error?: string[];
  data?: unknown;
  statusCode?: number;
}

export function ok(data?: unknown): SR {
  return { status: 'successful', data };
}

export function fail(error: string, status: SRStatus = 'error'): SR {
  return { status, error: [error] };
}
