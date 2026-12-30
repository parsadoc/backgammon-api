import { environment } from '../const/environment.js';
import { MatchRoom, RoomPlayer } from './match-room.js';

const player = (userID: string): RoomPlayer => ({
  userID,
  name: userID,
  username: userID,
  avatar: '',
});

const room = () =>
  new MatchRoom('match', 1, { white: player('w'), black: player('b') });

/// Both throw until the opening is decided.
function open(match: MatchRoom, now: number) {
  for (let i = 0; i < 50 && match.state.stage === 'opening'; i++) {
    for (const seat of match.actors()) {
      match.act(seat, { type: 'roll' }, now);
    }
  }
}

const roll = environment.rollSeconds * 1000;
const notice = environment.awayNoticeSeconds * 1000;

describe('MatchRoom', () => {
  it('each player throws only their own opening die', () => {
    const match = room();
    const now = Date.now();
    expect(match.act('black', { type: 'roll' }, now)).not.toBeNull();
    expect(match.state.die1).toBe(0);
    expect(match.state.die2).not.toBe(0);
    expect(match.actors()).toEqual(['white']);
    expect(match.act('black', { type: 'roll' }, now)).toBeNull();
    open(match, now);
    expect(match.state.stage).toBe('moving');
    expect(match.state.die1).not.toBe(match.state.die2);
    expect(match.state.turn).toBe(
      match.state.die1 > match.state.die2 ? 'white' : 'black',
    );
  });

  it('throws the dice itself when the roll clock runs out', () => {
    const match = room();
    let now = Date.now();
    for (let i = 0; i < 50 && match.state.stage === 'opening'; i++) {
      now = match.deadline!;
      match.tick(now);
    }
    expect(match.state.stage).toBe('moving');
    expect(match.deadline! - now).toBe(environment.turnSeconds * 1000);
  });

  it('gives the roll 50 seconds', () => {
    const before = Date.now();
    const match = room();
    expect(match.deadline! - before).toBeGreaterThanOrEqual(roll);
    expect(match.deadline! - before).toBeLessThan(roll + 1000);
  });

  it('tells the opponent after ten seconds away, then lets them cancel', () => {
    const match = room();
    const now = Date.now();
    match.setAway('black', now);
    expect(match.deadline).toBeNull();
    match.tick(now + notice - 1);
    expect(match.view('white').away).toEqual([]);
    expect(match.mayCancel('white')).toBe(false);

    match.tick(now + notice);
    expect(match.view('white').away).toEqual(['black']);
    expect(match.mayCancel('black')).toBe(false);
    expect(match.mayCancel('white')).toBe(true);
    // Nothing is rolled or lost while waiting.
    expect(match.tick(now + roll * 2)).toBeNull();

    match.cancel();
    expect(match.over).toBe(true);
    expect(match.winner).toBeNull();
    expect(match.view('white').cancelled).toBe(true);
  });

  it('restarts the clock when the player comes back', () => {
    const match = room();
    const now = Date.now();
    open(match, now);
    const actor = match.actors()[0];
    match.setAway(actor, now);
    match.tick(now + notice);
    match.comeBack(actor, now + 20_000);
    expect(match.view(actor).away).toEqual([]);
    expect(match.deadline).toBeGreaterThan(now + 20_000);
  });

  it('cancels a match nobody returns to', () => {
    const match = room();
    const now = Date.now();
    match.setAway('white', now);
    match.tick(now + environment.awayLimitSeconds * 1000);
    expect(match.cancelled).toBe(true);
    expect(match.reason).toBeNull();
  });
});
