import { Injectable, NestMiddleware } from '@nestjs/common';
import { NextFunction, Request, Response } from 'express';
import { SR } from './server-response.js';

/// Wraps every JSON reply as `{status, data, error}`.
@Injectable()
export class ResponseMiddleware implements NestMiddleware {
  use(_req: Request, res: Response, next: NextFunction): void {
    const originalJson = res.json.bind(res);
    res.json = (body: SR) => {
      if (res.statusCode === 401 || res.statusCode === 403) {
        return originalJson({
          status: 'session_expired',
          statusCode: res.statusCode,
          error: body?.error ?? [],
          data: body?.data,
        });
      }
      const wrapped: SR = {
        status: body?.status ?? 'successful',
        data: body?.data,
        error: body?.error,
      };
      if (res.statusCode < 400) {
        if (wrapped.status === 'not_found') res.statusCode = 404;
        else if (wrapped.status === 'error') res.statusCode = 400;
        else if (wrapped.status === 'exists') res.statusCode = 409;
      }
      return originalJson(wrapped);
    };
    next();
  }
}
