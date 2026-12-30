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

const seats: Seat[] = ['white', 'black'];
const other = (seat: Seat): Seat => (seat === 'white' ? 'black' : 'white');

/// The least a player gets after the clock was stopped for them.
const resumeMs = 10_000;

/// A pip lead this large means the game was as good as won.
const clearLeadPips = 30;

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

  /// Ended without a winner because a player never came back.
  cancelled = false;

  /// When each missing player dropped, in ms.
  awaySince: Partial<Record<Seat, number>> = {};
  /// Missing long enough that the opponent has been told.
  awayNoticed = new Set<Seat>();
  nextAsked = new Set<Seat>();

  /// Checker steps each player has kept, over the whole match.
  readonly steps: Record<Seat, number> = { white: 0, black: 0 };
  /// The winner was clearly ahead when the other side gave up.
  farAhead = false;

  /// What was left on a clock stopped for a missing player.
  private heldMs: number | null = null;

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
    return this.winner !== null || this.cancelled;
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
    if (this.state.stage === 'opening') {
      return action.type === 'roll' ? this.throwOpening([seat], now) : null;
    }
    if (!this.mayAct(seat, action.type)) return null;
    const reply = this.call(this.toCoreAction(action));
    if (!reply?.ok) return null;
    if (action.type === 'move') this.steps[seat]++;
    if (action.type === 'undo') this.steps[seat]--;
    this.commit(reply, now);
    return reply;
  }

  resign(seat: Seat, reason: EndReason): CoreReply | null {
    if (this.over) return null;
    this.farAhead = this.leads(other(seat));
    let reply: CoreReply | null = null;
    if (!this.state.gameOver) {
      reply = this.call({ type: 'resign', player: seat });
      if (reply.ok) this.state = reply.state;
    }
    this.winner = other(seat);
    this.reason = reason;
    this.stopClocks();
    this.seq++;
    return reply;
  }

  setAway(seat: Seat, now: number) {
    if (this.over || this.awaySince[seat] !== undefined) return;
    this.awaySince[seat] = now;
    this.holdClock(now);
  }

  comeBack(seat: Seat, now: number) {
    if (this.awaySince[seat] === undefined) return;
    delete this.awaySince[seat];
    this.awayNoticed.delete(seat);
    this.seq++;
    this.holdClock(now);
  }

  /// Only the player left waiting may give the match up without a result.
  mayCancel(seat: Seat): boolean {
    return !this.over && this.awayNoticed.has(other(seat));
  }

  cancel() {
    if (this.over) return;
    this.cancelled = true;
    this.stopClocks();
    this.seq++;
  }

  /// Next game of the match. Both players must ask.
  askNext(seat: Seat, now: number): 'asked' | 'started' | null {
    if (this.over || !this.state.gameOver || this.matchOver) return null;
    this.nextAsked.add(seat);
    if (this.nextAsked.size < 2) return 'asked';
    const reply = this.call({ type: 'next' });
    if (!reply.ok) return null;
    this.nextAsked.clear();
    this.commit(reply, now);
    return 'started';
  }

  /// Passes a blocked turn, throws the dice for a slow player, ends the
  /// match when a decision took too long, and watches missing players.
  tick(now: number): { reply: CoreReply | null } | null {
    if (this.over) return null;
    for (const seat of seats) {
      const since = this.awaySince[seat];
      if (since === undefined) continue;
      if (now - since >= environment.awayLimitSeconds * 1000) {
        this.cancel();
        return { reply: null };
      }
      if (
        now - since >= environment.awayNoticeSeconds * 1000 &&
        !this.awayNoticed.has(seat)
      ) {
        this.awayNoticed.add(seat);
        this.seq++;
        return { reply: null };
      }
    }
    if (this.passAt && now >= this.passAt) {
      const reply = this.call({ type: 'pass' });
      if (reply.ok) this.commit(reply, now);
      return { reply };
    }
    if (this.deadline && now >= this.deadline) {
      if (this.state.stage === 'opening') {
        return { reply: this.throwOpening(this.actors(), now) };
      }
      if (this.state.stage === 'preRoll') {
        const reply = this.call({ type: 'roll' });
        if (reply.ok) this.commit(reply, now);
        return { reply };
      }
      return { reply: this.resign(this.actors()[0], 'timeout') };
    }
    return null;
  }

  /// The players who must act now.
  actors(): Seat[] {
    const { stage, turn, die1, die2, openingTie, gameOver } = this.state;
    if (gameOver) return [];
    if (stage === 'opening') {
      if (openingTie) return [...seats];
      return seats.filter((seat) => (seat === 'white' ? die1 : die2) === 0);
    }
    return [stage === 'doubleOffer' ? other(turn) : turn];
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
      deadline: this.deadline,
      serverNow: Date.now(),
      winner: this.winner,
      reason: this.reason,
      cancelled: this.cancelled,
      matchOver: this.over || this.matchOver,
      nextAsked: [...this.nextAsked],
      away: [...this.awayNoticed],
    };
  }

  /// Ahead in the running game, or in the score between two games.
  private leads(seat: Seat): boolean {
    const { gameOver, scores } = this.state;
    if (gameOver) {
      const [white, black] = scores;
      return seat === 'white' ? white > black : black > white;
    }
    return this.pips(other(seat)) - this.pips(seat) >= clearLeadPips;
  }

  /// Pips left to bear every checker off. White counts are positive.
  private pips(seat: Seat): number {
    const white = seat === 'white';
    return this.state.points.reduce(
      (total, value, index) => {
        const count = Math.max(0, white ? value : -value);
        return total + count * (white ? index + 1 : 24 - index);
      },
      this.state.bar[white ? 0 : 1] * 25,
    );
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

  /// The opening: one die for each of [throwers] who has not thrown yet.
  private throwOpening(throwers: Seat[], now: number): CoreReply | null {
    let last: CoreReply | null = null;
    for (const seat of throwers) {
      const reply = this.call({ type: 'rollOpening', player: seat });
      if (!reply.ok) continue;
      this.state = reply.state;
      last = reply;
      if (reply.state.stage !== 'opening') break;
    }
    if (!last) return null;
    if (last.state.stage !== 'opening' || last.state.openingTie) {
      this.commit(last, now);
    } else {
      // The clock keeps running for the player still to throw.
      this.seq++;
      this.holdClock(now);
    }
    return last;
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
    this.stopClocks();
    if (this.over || this.state.gameOver) return;
    const check = reply ?? this.call();
    if (check.blocked || check.closedOut) {
      this.passAt = now + environment.autoPassMs;
      return;
    }
    const rolling =
      this.state.stage === 'opening' || this.state.stage === 'preRoll';
    const seconds = rolling ? environment.rollSeconds : environment.turnSeconds;
    this.deadline = now + seconds * 1000;
    this.holdClock(now);
  }

  private stopClocks() {
    this.passAt = null;
    this.deadline = null;
    this.heldMs = null;
  }

  /// Stops the clock while a player who has to act is missing.
  private holdClock(now: number) {
    const held = this.actors().some((seat) => this.awaySince[seat] !== undefined);
    if (held && this.deadline !== null) {
      this.heldMs = this.deadline - now;
      this.deadline = null;
    } else if (!held && this.heldMs !== null) {
      this.deadline = now + Math.max(this.heldMs, resumeMs);
      this.heldMs = null;
    }
  }
}
