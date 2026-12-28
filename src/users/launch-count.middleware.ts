import { Injectable, NestMiddleware } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { NextFunction, Request, Response } from 'express';
import { bearer, readToken } from '../auth/auth.guard.js';
import { normalizeLaunchId } from './user-stats.js';
import { UsersService } from './users.service.js';

@Injectable()
export class LaunchCountMiddleware implements NestMiddleware {
  private readonly counted = new Map<string, string>();

  constructor(
    private readonly jwt: JwtService,
    private readonly users: UsersService,
  ) {}

  async use(req: Request, _res: Response, next: NextFunction): Promise<void> {
    const userID = this.playerID(req);
    const launchId = normalizeLaunchId(req.header('x-app-launch'));
    if (userID && launchId && this.counted.get(userID) !== launchId) {
      try {
        await this.users.rememberLaunch(userID, launchId);
        this.remember(userID, launchId);
      } catch {
        // Counting an open must not block the request.
      }
    }
    next();
  }

  private playerID(req: Request): string | null {
    const payload = readToken(this.jwt, bearer(req.headers.authorization));
    const id = payload?.userID?.trim();
    return id ? id : null;
  }

  private remember(userID: string, launchId: string): void {
    if (this.counted.size >= 10_000) this.counted.clear();
    this.counted.set(userID, launchId);
  }
}
