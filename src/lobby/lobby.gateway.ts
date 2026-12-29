import { Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { JwtService } from '@nestjs/jwt';
import {
  ConnectedSocket,
  MessageBody,
  OnGatewayConnection,
  OnGatewayDisconnect,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { randomInt } from 'node:crypto';
import { Model } from 'mongoose';
import { Server, Socket } from 'socket.io';
import { v4 as uuidv4 } from 'uuid';
import { readToken } from '../auth/auth.guard.js';
import { environment } from '../const/environment.js';
import { FriendsService } from '../friends/friends.service.js';
import { CoreReply, Seat } from '../game/core/core.js';
import { MatchRecord, matchSchemaName } from '../game/match.schema.js';
import { EndReason, MatchRoom, RoomPlayer } from '../game/match-room.js';
import { PushService } from '../push/push.service.js';
import { toPublicUser, UserRecord, userSchemaName } from '../users/user.schema.js';
import { matchLengths } from '../users/users.service.js';

interface Presence {
  user: ReturnType<typeof toPublicUser>;
  sockets: Set<string>;
  matchLength: number;
  cubeAllowed: boolean;
  roomId: string | null;
}

interface Invite {
  id: string;
  from: string;
  to: string;
  matchLength: number;
  cubeAllowed: boolean;
  timer: NodeJS.Timeout;
}

interface Ask {
  from: string;
  to: string;
  at: number;
}

/// Every handler answers its caller with this, as the socket.io ack.
type Reply = { ok: boolean; error?: string; data?: unknown };

const done = (data?: unknown): Reply => ({ ok: true, data });
const refused = (error: string): Reply => ({ ok: false, error });

const room = (userID: string) => `user:${userID}`;

/// Online play over one socket per app. Presence, the player list,
/// invites, and live matches all go through here.
@WebSocketGateway({
  cors: { origin: '*' },
  // Short, so a dropped network is noticed within seconds.
  pingInterval: 4000,
  pingTimeout: 4000,
})
export class LobbyGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer() server: Server;

  private readonly logger = new Logger(LobbyGateway.name);
  private readonly online = new Map<string, Presence>();
  private readonly socketUser = new Map<string, string>();
  private readonly invites = new Map<string, Invite>();
  private readonly rooms = new Map<string, MatchRoom>();
  /// Offline friends asked to play, keyed by "from:to".
  private readonly asks = new Map<string, Ask>();
  private lobbyDirty = false;

  constructor(
    private readonly jwt: JwtService,
    private readonly friends: FriendsService,
    private readonly push: PushService,
    @InjectModel(userSchemaName) private readonly users: Model<UserRecord>,
    @InjectModel(matchSchemaName) private readonly matches: Model<MatchRecord>,
  ) {
    setInterval(() => this.tick(), 500);
    setInterval(() => this.flushLobby(), 1000);
  }

  async handleConnection(socket: Socket) {
    const token =
      (socket.handshake.auth?.token as string | undefined) ??
      (socket.handshake.query?.token as string | undefined);
    const payload = readToken(this.jwt, token);
    const user = payload ? await this.users.findById(payload.userID) : null;
    if (!user) {
      socket.emit('session:expired');
      socket.disconnect(true);
      return;
    }
    const userID = String(user._id);
    this.socketUser.set(socket.id, userID);
    await socket.join(room(userID));

    let presence = this.online.get(userID);
    const arrived = !presence;
    if (!presence) {
      presence = {
        user: toPublicUser(user),
        sockets: new Set(),
        matchLength: user.matchLength ?? 0,
        cubeAllowed: user.cubeAllowed !== false,
        roomId: null,
      };
      this.online.set(userID, presence);
    }
    presence.sockets.add(socket.id);
    presence.user = toPublicUser(user);

    // Coming back to a match in progress.
    const live = this.roomOf(userID);
    if (live) {
      presence.roomId = live.id;
      const seat = live.seatOf(userID)!;
      live.comeBack(seat, Date.now());
      socket.emit('match:state', this.matchView(live, seat));
      this.broadcastMatch(live);
    }
    socket.emit('hello', {
      user: presence.user,
      matchLength: presence.matchLength,
      cubeAllowed: presence.cubeAllowed,
      matchId: live?.id ?? null,
    });
    await this.sendFriends(userID);
    if (arrived) this.answerAsks(presence);
    this.lobbyDirty = true;
  }

  async handleDisconnect(socket: Socket) {
    const userID = this.socketUser.get(socket.id);
    this.socketUser.delete(socket.id);
    if (!userID) return;
    const presence = this.online.get(userID);
    if (!presence) return;
    presence.sockets.delete(socket.id);
    if (presence.sockets.size > 0) return;

    this.online.delete(userID);
    this.dropInvitesOf(userID);
    const live = this.roomOf(userID);
    if (live && !live.over) {
      const seat = live.seatOf(userID)!;
      live.setAway(seat, Date.now());
      this.broadcastMatch(live);
    }
    void this.users.updateOne({ _id: userID }, { $set: { lastSeenAt: new Date() } });
    this.lobbyDirty = true;
    await this.notifyFriends(userID);
  }

  /// Saves the online match choice and refreshes the lists.
  @SubscribeMessage('lobby:watch')
  async watch(
    @ConnectedSocket() socket: Socket,
    @MessageBody() body: { matchLength?: number; cubeAllowed?: boolean },
  ): Promise<Reply> {
    const presence = this.presenceOf(socket);
    if (!presence) return refused('offline');
    const length = Number(body?.matchLength ?? presence.matchLength);
    if (!(matchLengths as readonly number[]).includes(length)) {
      return refused('bad match length');
    }
    const cubeAllowed =
      body?.cubeAllowed === undefined ? presence.cubeAllowed : body.cubeAllowed === true;
    presence.matchLength = length;
    presence.cubeAllowed = cubeAllowed;
    await this.users.updateOne(
      { _id: presence.user.id },
      { $set: { matchLength: length, cubeAllowed } },
    );
    presence.user.matchLength = length;
    presence.user.cubeAllowed = cubeAllowed;
    const fresh = await this.users.findById(presence.user.id);
    if (fresh) presence.user = toPublicUser(fresh);
    socket.emit('lobby:list', this.lobbyFor(presence));
    this.lobbyDirty = true;
    return done();
  }

  @SubscribeMessage('invite:send')
  async sendInvite(
    @ConnectedSocket() socket: Socket,
    @MessageBody() body: { to?: string; matchLength?: number },
  ): Promise<Reply> {
    const me = this.presenceOf(socket);
    if (!me) return refused('offline');
    const target = body?.to ? this.online.get(body.to) : undefined;
    if (!target) return refused('offline');
    if (target.user.id === me.user.id) return refused('self');
    if (me.roomId || target.roomId) return refused('busy');

    // A friend is invited to the inviter's match; strangers must agree.
    const friends = await this.friends.areFriends(me.user.id, target.user.id);
    const length = friends
      ? me.matchLength || 5
      : this.inviteLength(me, target, body?.matchLength);
    if (length === null) return refused('length');
    if (!friends && me.cubeAllowed !== target.cubeAllowed) return refused('cube');

    const invite = this.createInvite(me, target, length);
    return done({ id: invite.id, seconds: environment.inviteSeconds });
  }

  /// Sends an offline friend a push asking to play.
  @SubscribeMessage('invite:notify')
  async notifyFriend(
    @ConnectedSocket() socket: Socket,
    @MessageBody() body: { to?: string },
  ): Promise<Reply> {
    const me = this.presenceOf(socket);
    if (!me) return refused('offline');
    const to = String(body?.to ?? '');
    if (!to || to === me.user.id) return refused('self');
    if (!(await this.friends.areFriends(me.user.id, to))) {
      return refused('not friends');
    }
    if (this.online.has(to)) return refused('online');

    const key = `${me.user.id}:${to}`;
    const now = Date.now();
    const last = this.asks.get(key);
    if (last && now - last.at < environment.askAgainSeconds * 1000) {
      return refused('wait');
    }
    this.asks.set(key, { from: me.user.id, to, at: now });
    const record = await this.users.findById(to);
    const sent = await this.push.send(
      record?.fcm,
      'نردستان',
      `«${me.user.name}» می‌خواهد با شما بازی کند`,
      { type: 'invite' },
    );
    if (!sent) {
      this.asks.delete(key);
      return refused('no push');
    }
    return done();
  }

  @SubscribeMessage('invite:answer')
  answerInvite(
    @ConnectedSocket() socket: Socket,
    @MessageBody() body: { id?: string; accept?: boolean },
  ): Reply {
    const me = this.presenceOf(socket);
    const invite = body?.id ? this.invites.get(body.id) : undefined;
    if (!me || !invite || invite.to !== me.user.id) return refused('gone');
    this.closeInvite(invite);
    const from = this.online.get(invite.from);
    if (!body?.accept) {
      this.server.to(room(invite.from)).emit('invite:declined', { id: invite.id });
      return done();
    }
    if (!from) return refused('gone');
    if (from.roomId || me.roomId) {
      this.server.to(room(invite.from)).emit('invite:declined', { id: invite.id, reason: 'busy' });
      return refused('busy');
    }
    this.startMatch(from, me, invite.matchLength, invite.cubeAllowed);
    return done();
  }

  @SubscribeMessage('invite:cancel')
  cancelInvite(@ConnectedSocket() socket: Socket, @MessageBody() body: { id?: string }) {
    const me = this.presenceOf(socket);
    const invite = body?.id ? this.invites.get(body.id) : undefined;
    if (!me || !invite || invite.from !== me.user.id) return;
    this.closeInvite(invite);
    this.server.to(room(invite.to)).emit('invite:cancelled', { id: invite.id });
  }

  @SubscribeMessage('match:act')
  matchAct(
    @ConnectedSocket() socket: Socket,
    @MessageBody() body: { type: string; from?: number; to?: number; die?: number; accept?: boolean },
  ): Reply {
    const live = this.liveRoom(socket);
    if (!live) return refused('no match');
    const { match, seat } = live;
    const reply = match.act(seat, body ?? { type: '' }, Date.now());
    if (!reply) return refused('not allowed');
    this.broadcastMatch(match, reply);
    void this.finishIfOver(match);
    return done();
  }

  @SubscribeMessage('match:next')
  matchNext(@ConnectedSocket() socket: Socket): Reply {
    const live = this.liveRoom(socket);
    if (!live) return refused('no match');
    const result = live.match.askNext(live.seat, Date.now());
    if (!result) return refused('not allowed');
    this.broadcastMatch(live.match);
    return done();
  }

  @SubscribeMessage('match:leave')
  async matchLeave(@ConnectedSocket() socket: Socket): Promise<Reply> {
    const live = this.liveRoom(socket);
    if (!live) return refused('no match');
    const { match, seat } = live;
    if (!match.over) {
      match.resign(seat, match.matchOver ? 'played' : 'left');
      this.broadcastMatch(match);
      await this.finishIfOver(match);
    }
    this.releaseRoom(match);
    return done();
  }

  @SubscribeMessage('match:cancel')
  matchCancel(@ConnectedSocket() socket: Socket): Reply {
    const live = this.liveRoom(socket);
    if (!live) return refused('no match');
    if (!live.match.mayCancel(live.seat)) return refused('not allowed');
    live.match.cancel();
    this.broadcastMatch(live.match);
    this.releaseRoom(live.match);
    return done();
  }

  @SubscribeMessage('friends:refresh')
  async friendsRefresh(@ConnectedSocket() socket: Socket) {
    const userID = this.socketUser.get(socket.id);
    if (userID) await this.sendFriends(userID);
  }

  /// Called by the friends routes after a change.
  async friendsChanged(...userIDs: string[]) {
    for (const id of userIDs) await this.sendFriends(id);
  }

  isOnline(userID: string) {
    return this.online.has(userID);
  }

  // ---------------------------------------------------------------- helpers

  private presenceOf(socket: Socket): Presence | null {
    const userID = this.socketUser.get(socket.id);
    return userID ? (this.online.get(userID) ?? null) : null;
  }

  private roomOf(userID: string): MatchRoom | null {
    for (const match of this.rooms.values()) {
      if (match.seatOf(userID)) return match;
    }
    return null;
  }

  private liveRoom(socket: Socket): { match: MatchRoom; seat: Seat } | null {
    const userID = this.socketUser.get(socket.id);
    if (!userID) return null;
    const match = this.roomOf(userID);
    const seat = match?.seatOf(userID);
    return match && seat ? { match, seat } : null;
  }

  /// A player who picked "all" takes the other side's length. Two "all"
  /// players play to 5. Otherwise both must want the same length.
  private inviteLength(me: Presence, target: Presence, asked?: number): number | null {
    const mine = me.matchLength;
    const theirs = target.matchLength;
    if (mine !== 0 && theirs !== 0) return mine === theirs ? mine : null;
    if (mine !== 0) return mine;
    if (theirs !== 0) return theirs;
    return asked === 1 || asked === 3 || asked === 5 ? asked : 5;
  }

  private startMatch(
    a: Presence,
    b: Presence,
    matchLength: number,
    cubeAllowed: boolean,
  ) {
    const aWhite = randomInt(2) === 0;
    const player = (p: Presence): RoomPlayer => ({
      userID: p.user.id,
      name: p.user.name,
      username: p.user.username,
      avatar: p.user.avatar,
    });
    const match = new MatchRoom(
      uuidv4(),
      matchLength,
      {
        white: player(aWhite ? a : b),
        black: player(aWhite ? b : a),
      },
      cubeAllowed,
    );
    this.rooms.set(match.id, match);
    a.roomId = match.id;
    b.roomId = match.id;
    this.broadcastMatch(match);
    this.lobbyDirty = true;
  }

  private matchView(match: MatchRoom, seat: Seat) {
    return match.view(seat);
  }

  private broadcastMatch(match: MatchRoom, reply?: CoreReply | null) {
    for (const seat of ['white', 'black'] as Seat[]) {
      this.server.to(room(match.players[seat].userID)).emit('match:state', {
        ...match.view(seat),
        cues: reply?.cues ?? [],
        moves: reply?.moves ?? [],
      });
    }
  }

  private async finishIfOver(match: MatchRoom) {
    if (!match.over || match.reason === null) return;
    const key = `saved:${match.id}`;
    if (this.saved.has(key)) return;
    this.saved.add(key);
    const winner = match.players[match.winner!].userID;
    const loser = match.players[match.winner === 'white' ? 'black' : 'white'].userID;
    try {
      await this.matches.create({
        players: [
          { userID: match.players.white.userID, seat: 'white' },
          { userID: match.players.black.userID, seat: 'black' },
        ],
        matchPoints: match.matchPoints,
        scores: match.state.scores,
        winner,
        reason: match.reason as EndReason,
        startedAt: match.startedAt,
      });
      await this.users.updateOne({ _id: winner }, { $inc: { wins: 1 } });
      await this.users.updateOne({ _id: loser }, { $inc: { losses: 1 } });
      const friends = await this.friends.areFriends(winner, loser);
      if (!friends) {
        await this.users.updateOne({ _id: winner }, { $inc: { rating: 12 } });
        const loserUser = await this.users.findById(loser);
        const next = Math.max(0, (loserUser?.rating ?? 0) - 12);
        await this.users.updateOne({ _id: loser }, { $set: { rating: next } });
      }
      for (const id of [winner, loser]) {
        const presence = this.online.get(id);
        const fresh = await this.users.findById(id);
        if (presence && fresh) presence.user = toPublicUser(fresh);
      }
      this.lobbyDirty = true;
    } catch (error) {
      this.logger.warn(`Could not save match: ${String(error)}`);
    }
  }

  private saved = new Set<string>();

  /// Frees both players once both have left the finished match.
  private releaseRoom(match: MatchRoom) {
    for (const seat of ['white', 'black'] as Seat[]) {
      const presence = this.online.get(match.players[seat].userID);
      if (presence?.roomId === match.id) presence.roomId = null;
    }
    this.rooms.delete(match.id);
    this.lobbyDirty = true;
  }

  private tick() {
    const now = Date.now();
    for (const match of this.rooms.values()) {
      const event = match.tick(now);
      if (!event) continue;
      this.broadcastMatch(match, event.reply);
      if (match.cancelled) this.releaseRoom(match);
      else if (match.over) void this.finishIfOver(match);
    }
  }

  /// Players a watcher sees: online and wanting a matching length. Those
  /// already playing are marked busy and listed last.
  private lobbyFor(watcher: Presence) {
    const list = [];
    for (const other of this.online.values()) {
      if (other.user.id === watcher.user.id) continue;
      const mine = watcher.matchLength;
      const theirs = other.matchLength;
      if (mine !== 0 && theirs !== 0 && mine !== theirs) continue;
      if (watcher.cubeAllowed !== other.cubeAllowed) continue;
      list.push({
        ...other.user,
        matchLength: theirs,
        cubeAllowed: other.cubeAllowed,
        online: true,
        busy: Boolean(other.roomId),
      });
    }
    list.sort((a, b) => Number(a.busy) - Number(b.busy) || a.name.localeCompare(b.name));
    return list;
  }

  private flushLobby() {
    if (!this.lobbyDirty) return;
    this.lobbyDirty = false;
    for (const presence of this.online.values()) {
      this.server.to(room(presence.user.id)).emit('lobby:list', this.lobbyFor(presence));
    }
    void this.broadcastFriendStatus();
  }

  private async sendFriends(userID: string) {
    if (!this.online.has(userID)) return;
    const list = await this.friends.list(userID);
    this.server.to(room(userID)).emit(
      'friends:list',
      list.map((friend) => ({
        ...friend,
        online: this.online.has(friend.id),
        busy: Boolean(this.online.get(friend.id)?.roomId),
      })),
    );
  }

  private async notifyFriends(userID: string) {
    const ids = await this.friends.friendIds(userID);
    for (const id of ids) await this.sendFriends(id);
  }

  private async broadcastFriendStatus() {
    for (const userID of this.online.keys()) await this.sendFriends(userID);
  }

  private createInvite(from: Presence, to: Presence, matchLength: number): Invite {
    this.dropInvitesOf(from.user.id);
    const invite: Invite = {
      id: uuidv4(),
      from: from.user.id,
      to: to.user.id,
      matchLength,
      cubeAllowed: from.cubeAllowed,
      timer: setTimeout(() => this.expireInvite(invite.id), environment.inviteSeconds * 1000),
    };
    this.invites.set(invite.id, invite);
    this.server.to(room(to.user.id)).emit('invite:received', {
      id: invite.id,
      from: from.user,
      matchLength,
      cubeAllowed: from.cubeAllowed,
      seconds: environment.inviteSeconds,
    });
    return invite;
  }

  /// A friend who was asked has opened the app: invite them for whoever
  /// asked and is still here.
  private answerAsks(target: Presence) {
    const now = Date.now();
    for (const [key, ask] of this.asks) {
      if (ask.to !== target.user.id) continue;
      this.asks.delete(key);
      const from = this.online.get(ask.from);
      if (!from || from.roomId || target.roomId) continue;
      if (now - ask.at > environment.askSeconds * 1000) continue;
      const invite = this.createInvite(from, target, from.matchLength || 5);
      this.server
        .to(room(ask.from))
        .emit('invite:sent', { id: invite.id, to: ask.to });
      return;
    }
  }

  private closeInvite(invite: Invite) {
    clearTimeout(invite.timer);
    this.invites.delete(invite.id);
  }

  private expireInvite(id: string) {
    const invite = this.invites.get(id);
    if (!invite) return;
    this.closeInvite(invite);
    this.server.to(room(invite.from)).emit('invite:expired', { id });
    this.server.to(room(invite.to)).emit('invite:cancelled', { id });
  }

  private dropInvitesOf(userID: string) {
    for (const invite of [...this.invites.values()]) {
      if (invite.from !== userID && invite.to !== userID) continue;
      this.closeInvite(invite);
      const otherID = invite.from === userID ? invite.to : invite.from;
      this.server.to(room(otherID)).emit('invite:cancelled', { id: invite.id });
    }
  }
}
