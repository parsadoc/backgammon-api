import { Injectable, Logger } from '@nestjs/common';
import { cert, getApps, initializeApp, ServiceAccount } from 'firebase-admin/app';
import { getMessaging } from 'firebase-admin/messaging';
import { readFileSync } from 'node:fs';
import { environment } from '../const/environment.js';

/// Sends push through Firebase. Stays quiet when no service account is set.
@Injectable()
export class PushService {
  private readonly logger = new Logger(PushService.name);
  private warned = false;

  async send(
    token: string | undefined,
    title: string,
    body: string,
    data: Record<string, string> = {},
  ): Promise<boolean> {
    if (!token || !this.ready()) return false;
    try {
      await getMessaging().send({ token, notification: { title, body }, data });
      return true;
    } catch (error) {
      this.logger.warn(`Push failed: ${String(error)}`);
      return false;
    }
  }

  private ready(): boolean {
    if (getApps().length > 0) return true;
    const raw = this.account();
    if (!raw) {
      if (!this.warned) {
        this.warned = true;
        this.logger.warn('Push disabled: no Firebase service account');
      }
      return false;
    }
    try {
      initializeApp({ credential: cert(JSON.parse(raw) as ServiceAccount) });
      return true;
    } catch (error) {
      this.logger.warn(`Push disabled: ${String(error)}`);
      return false;
    }
  }

  private account(): string | undefined {
    if (environment.firebaseServiceAccountJson) {
      return environment.firebaseServiceAccountJson;
    }
    if (!environment.firebaseServiceAccountPath) return undefined;
    try {
      return readFileSync(environment.firebaseServiceAccountPath, 'utf8');
    } catch {
      return undefined;
    }
  }
}
