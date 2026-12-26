import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';
import { errorText } from '../const/error-messages.js';
import { environment } from '../const/environment.js';
import { wantsPersian } from '../common/persian.js';

export interface UserJwt {
  userID: string;
}

export type AuthedRequest = Request & { user?: UserJwt };

export function readToken(jwt: JwtService, token?: string): UserJwt | null {
  if (!token) return null;
  try {
    const payload = jwt.verify<UserJwt>(token, { secret: environment.jwtSecret });
    return payload?.userID ? payload : null;
  } catch {
    return null;
  }
}

export function bearer(header?: string): string | undefined {
  if (!header) return undefined;
  const [scheme, token] = header.split(' ');
  return scheme?.toLowerCase() === 'bearer' ? token : undefined;
}

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly jwt: JwtService) {}

  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest<AuthedRequest>();
    const payload = readToken(this.jwt, bearer(req.headers.authorization));
    if (!payload) {
      throw new UnauthorizedException(errorText('invalidToken', wantsPersian(req)));
    }
    req.user = payload;
    return true;
  }
}
