import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { environment } from '../const/environment.js';
import { toPublicUser, UserRecord } from '../users/user.schema.js';
import { mergeStats, readStatsHints, type UserStatsInput } from '../users/user-stats.js';
import { UsersService } from '../users/users.service.js';
import { DeviceLoginDto, EmailLoginDto } from './auth.dto.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly users: UsersService,
    private readonly jwt: JwtService,
  ) {}

  /// Finds the guest account of this device, or opens a new one.
  async deviceLogin(body: DeviceLoginDto, hints: UserStatsInput = {}) {
    const deviceID = body.deviceID.trim();
    let user = await this.users.users.findOne({ deviceID });
    if (!user) {
      user = await this.createUser({ deviceID, holder: body.holder ?? hints.holder });
    }
    await this.keepLoginFields(user, mergeStats(body, hints));
    return this.session(await user.save());
  }

  /// Signs in or creates the player from the email Google Sign-In returned.
  /// A guest on this device keeps their account and username.
  async emailLogin(body: EmailLoginDto, hints: UserStatsInput = {}) {
    const email = body.email.trim().toLowerCase();
    const deviceID = body.deviceID.trim();
    let user = await this.users.users.findOne({ email });
    if (user) {
      await this.claimDevice(user, deviceID);
    } else {
      const guest = await this.users.users.findOne({ deviceID });
      if (guest && !guest.email) {
        user = guest;
        user.email = email;
        if (body.name?.trim()) user.name = body.name.trim();
      } else {
        if (guest) await this.releaseDevice(guest);
        user = await this.createUser({
          deviceID,
          email,
          name: body.name,
          holder: body.holder ?? hints.holder,
        });
      }
    }
    if (body.googleId?.trim()) user.googleId = body.googleId.trim();
    if (body.avatar?.startsWith('https://')) user.avatar = body.avatar;
    await this.keepLoginFields(user, mergeStats(body, hints));
    return this.session(await user.save());
  }

  /// Links Google to the signed-in guest. When the email already owns an
  /// account, this device moves to that account.
  async linkEmail(userID: string, body: EmailLoginDto, hints: UserStatsInput = {}) {
    const current = await this.users.byId(userID);
    if (!current) return null;
    const email = body.email.trim().toLowerCase();
    const owner = await this.users.users.findOne({ email });
    if (owner && owner._id !== current._id) {
      await this.claimDevice(owner, body.deviceID.trim());
      await this.keepLoginFields(owner, mergeStats(body, hints));
      return this.session(await owner.save());
    }
    current.email = email;
    if (body.googleId?.trim()) current.googleId = body.googleId.trim();
    if (body.avatar?.startsWith('https://')) current.avatar = body.avatar;
    if (body.name?.trim() && current.name === current.username) {
      current.name = body.name.trim();
    }
    await this.keepLoginFields(current, mergeStats(body, hints));
    return this.session(await current.save());
  }

  statsHints(req: { header(name: string): string | undefined }) {
    return readStatsHints(req);
  }

  private async createUser(fields: {
    deviceID: string;
    email?: string;
    name?: string;
    holder?: string;
  }) {
    const username = await this.users.freshUsername();
    return new this.users.users({
      username,
      name: fields.name?.trim() || username,
      deviceID: fields.deviceID,
      email: fields.email,
      holder: fields.holder,
      launchCount: 0,
    });
  }

  private async keepLoginFields(
    user: UserRecord & { save(): Promise<unknown> },
    body: UserStatsInput,
  ) {
    Object.assign(user, this.users.statsPatch(body));
    user.lastSeenAt = new Date();
    const launchId = body.launchId;
    if (launchId && user.lastLaunchId !== launchId) {
      user.launchCount = (user.launchCount ?? 0) + 1;
      user.lastLaunchId = launchId;
    }
  }

  /// One device belongs to one account at a time.
  private async claimDevice(user: UserRecord, deviceID: string) {
    if (!deviceID || user.deviceID === deviceID) return;
    await this.users.users.updateMany(
      { deviceID, _id: { $ne: user._id } },
      { $unset: { deviceID: 1 } },
    );
    user.deviceID = deviceID;
  }

  private async releaseDevice(user: UserRecord & { save(): Promise<unknown> }) {
    user.deviceID = undefined;
    await user.save();
  }

  private session(user: UserRecord) {
    return {
      accessToken: this.jwt.sign(
        { userID: String(user._id) },
        { secret: environment.jwtSecret, expiresIn: '10y' },
      ),
      user: toPublicUser(user),
    };
  }
}
