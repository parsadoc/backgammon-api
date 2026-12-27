import { environment } from '../const/environment.js';
import { coreCall, CoreAction, CoreReply, CoreState, Seat } from './core/core.js';

export interface RoomPlayer {
  userID: string;
  name: string;
  username: string;
  avatar: string;
}

export type EndReason = 'played' | 'resign' | 'timeout' | 'left';

export interface PlayerAction {
  type: string;
  from?: number;
  to?: number;
  die?: number;
  accept?: boolean;
}

const other = (seat: Seat): Seat => (seat === 'white' ? 'black' : 'white');

/// One live match. The compiled rules decide every move; this class only
/// decides who may act and keeps the clocks.
export class MatchRoom {
  readonly startedAt = new Date();
  state: CoreState;
  seq = 0;
  deadline: number | null = null;
  passAt: number | null = null;
  winner: Seat | null = null;
  reason: EndReason | null = null;

  /// When each missing player dropped, in ms.
  awaySince: Partial<Record<Seat, number>> = {};
  nextAsked = new Set<Seat>();

  /// Opening roll: players who asked to roll. The server rolls for both
  /// once both have asked, or when the clock runs out.
  private openingAsked = new Set<Seat>();

  constructor(
    readonly id: string,
    readonly matchPoints: number,
    readonly players: Record<Seat, RoomPlayer>,
    readonly cubeAllowed = true,
  ) {
    this.state = this.call().state;
    this.retime(Date.now());
  }

  seatOf(userID: string): Seat | null {
    if (this.players.white.userID === userID) return 'white';
    if (this.players.black.userID === userID) return 'black';
    return null;
  }

  get over(): boolean {
    return this.winner !== null;
  }

  get matchOver(): boolean {
    const [white, black] = this.state.scores;
    return (
      this.state.gameOver &&
      (white >= this.matchPoints || black >= this.matchPoints)
    );
  }

  /// Applies one action from [seat]. Null when it is not allowed now.
  act(seat: Seat, action: PlayerAction, now: number): CoreReply | null {
    if (this.over) return null;
    if (this.state.stage === 'opening') return this.openingRoll(seat, action, now);
    if (!this.mayAct(seat, action.type)) return null;
    const reply = this.call(this.toCoreAction(action));
    if (!reply?.ok) return null;
    this.commit(reply, now);
    return reply;
  }

  resign(seat: Seat, reason: EndReason): CoreReply | null {
    if (this.over) return null;
    let reply: CoreReply | null = null;
    if (!this.state.gameOver) {
      reply = this.call({ type: 'resign', player: seat });
      if (reply.ok) this.state = reply.state;
    }
    this.winner = other(seat);
    this.reason = reason;
    this.deadline = null;
    this.passAt = null;
    this.seq++;
    return reply;
  }

  /// Next game of the match. Both players must ask.
  askNext(seat: Seat, now: number): 'asked' | 'started' | null {
    if (this.over || !this.state.gameOver || this.matchOver) return null;
    this.nextAsked.add(seat);
    if (this.nextAsked.size < 2) return 'asked';
    const reply = this.call({ type: 'next' });
    if (!reply.ok) return null;
    this.nextAsked.clear();
    this.openingAsked.clear();
    this.commit(reply, now);
    return 'started';
  }

  /// Passes a blocked turn, or ends the match when a clock ran out.
  tick(now: number): { kind: 'pass' | 'timeout'; reply: CoreReply | null } | null {
    if (this.over) return null;
    for (const seat of ['white', 'black'] as Seat[]) {
      const since = this.awaySince[seat];
      if (since && now - since >= environment.reconnectSeconds * 1000) {
        return { kind: 'timeout', reply: this.resign(seat, 'left') };
      }
    }
    if (this.passAt && now >= this.passAt) {
      const reply = this.call({ type: 'pass' });
      if (reply.ok) this.commit(reply, now);
      return { kind: 'pass', reply };
    }
    if (this.deadline && now >= this.deadline) {
      // In the opening the server rolls for whoever did not ask.
      if (this.state.stage === 'opening') {
        return { kind: 'pass', reply: this.rollOpening(now) };
      }
      return { kind: 'timeout', reply: this.resign(this.waitingOn(), 'timeout') };
    }
    return null;
  }

  /// A player who must act now. In the opening, both must ask to roll.
  waitingOn(): Seat {
    if (this.state.stage === 'opening') {
      return this.openingAsked.has('white') ? 'black' : 'white';
    }
    if (this.state.stage === 'doubleOffer') return other(this.state.turn);
    return this.state.turn;
  }

  view(forSeat: Seat) {
    return {
      id: this.id,
      seq: this.seq,
      matchPoints: this.matchPoints,
      cubeAllowed: this.cubeAllowed,
      you: forSeat,
      players: this.players,
      state: this.state,
      openingAsked: [...this.openingAsked],
      deadline: this.deadline,
      serverNow: Date.now(),
      winner: this.winner,
      reason: this.reason,
      matchOver: this.over || this.matchOver,
      nextAsked: [...this.nextAsked],
      away: Object.keys(this.awaySince),
    };
  }

  private mayAct(seat: Seat, type: string): boolean {
    const stage = this.state.stage;
    const turn = this.state.turn;
    switch (type) {
      case 'roll':
        return stage === 'preRoll' && turn === seat;
      case 'move':
      case 'undo':
      case 'end':
        return stage === 'moving' && turn === seat;
      case 'double':
        return stage === 'preRoll' && turn === seat;
      case 'respond':
        return stage === 'doubleOffer' && turn !== seat;
      default:
        return false;
    }
  }

  private toCoreAction(action: PlayerAction): CoreAction {
    if (action.type === 'move') {
      return {
        type: 'move',
        from: Number(action.from),
        to: Number(action.to),
        die: Number(action.die),
      };
    }
    if (action.type === 'respond') {
      return { type: 'respond', accept: action.accept === true };
    }
    return { type: action.type } as CoreAction;
  }

  /// Both players ask, then the server rolls one die for each.
  private openingRoll(seat: Seat, action: PlayerAction, now: number) {
    if (action.type !== 'roll' || this.openingAsked.has(seat)) return null;
    this.openingAsked.add(seat);
    if (this.openingAsked.size < 2) {
      this.seq++;
      return this.call();
    }
    return this.rollOpening(now);
  }

  private rollOpening(now: number): CoreReply | null {
    let reply = this.call({ type: 'roll' });
    // A tie rolls again by itself.
    for (let i = 0; i < 20 && reply.ok && reply.state.openingTie; i++) {
      this.state = reply.state;
      reply = this.call({ type: 'roll' });
    }
    if (!reply.ok) return null;
    this.openingAsked.clear();
    this.commit(reply, now);
    return reply;
  }

  private call(action?: CoreAction): CoreReply {
    return coreCall({
      matchPoints: this.matchPoints,
      cubeAllowed: this.cubeAllowed,
      state: this.state ?? null,
      action,
    });
  }

  private commit(reply: CoreReply, now: number) {
    this.state = reply.state;
    this.seq++;
    if (this.matchOver && !this.winner) {
      const [white, black] = this.state.scores;
      this.winner = white > black ? 'white' : 'black';
      this.reason = 'played';
    }
    this.retime(now, reply);
  }

  private retime(now: number, reply?: CoreReply) {
    this.passAt = null;
    this.deadline = null;
    if (this.over || this.state.gameOver) return;
    const check = reply ?? this.call();
    if (check.blocked || check.closedOut) {
      this.passAt = now + environment.autoPassMs;
      return;
    }
    this.deadline = now + environment.turnSeconds * 1000;
  }
}
