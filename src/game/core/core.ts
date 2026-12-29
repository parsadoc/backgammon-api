import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { createContext, runInContext } from 'node:vm';
import { fileURLToPath } from 'node:url';

export type Seat = 'white' | 'black';

export interface CoreMove {
  player: Seat;
  from: number;
  to: number;
  die: number;
  hit: boolean;
  fromCount: number;
  toCount: number;
  otherBar: number;
}

export interface CoreState {
  matchPoints: number;
  points: number[];
  bar: number[];
  off: number[];
  held: number[];
  turn: Seat;
  stage: 'opening' | 'preRoll' | 'moving' | 'doubleOffer' | 'gameEnd';
  die1: number;
  die2: number;
  openingTie: boolean;
  remaining: number[];
  cubeValue: number;
  cubeOwner: Seat | null;
  scores: number[];
  gameOver: boolean;
  history: unknown[];
  result: {
    winner: Seat;
    kind: 'single' | 'gammon' | 'backgammon';
    points: number;
    passed: boolean;
  } | null;
}

export interface CoreReply {
  ok: boolean;
  state: CoreState;
  cues: string[];
  moves: CoreMove[];
  legal: { from: number; to: number; die: number; hit: boolean }[];
  blocked: boolean;
  closedOut: boolean;
  canEndTurn: boolean;
  matchOver: boolean;
}

export type CoreAction =
  | { type: 'roll' | 'undo' | 'end' | 'pass' | 'double' | 'next' }
  | { type: 'move'; from: number; to: number; die: number }
  | { type: 'respond'; accept: boolean }
  | { type: 'rollOpening' | 'resign'; player: Seat };

interface CoreGlobal {
  backgammonCall?: (raw: string) => string;
  console: Console;
  globalThis: CoreGlobal;
  self: CoreGlobal;
}

let call: ((raw: string) => string) | null = null;

function coreDir(): string {
  return fileURLToPath(new URL('.', import.meta.url));
}

/// Loads the compiled Dart rules once. The server needs no Dart runtime.
function load(): (raw: string) => string {
  if (call) return call;
  const code = readFileSync(`${coreDir()}backgammon_core.js`, 'utf8');
  const sandbox = {} as CoreGlobal;
  sandbox.console = console;
  sandbox.globalThis = sandbox;
  sandbox.self = sandbox;
  runInContext(code, createContext(sandbox), { filename: 'backgammon_core.js' });
  if (typeof sandbox.backgammonCall !== 'function') {
    throw new Error('Vendored backgammon core did not start');
  }
  call = sandbox.backgammonCall;
  return call;
}

export function coreCall(input: {
  matchPoints: number;
  cubeAllowed?: boolean;
  state?: CoreState | null;
  action?: CoreAction;
}): CoreReply {
  const reply = JSON.parse(load()(JSON.stringify(input))) as CoreReply;
  if (!reply?.state) throw new Error('Backgammon core returned no state');
  return reply;
}

export function coreSha256(): string {
  const code = readFileSync(`${coreDir()}backgammon_core.js`);
  return createHash('sha256').update(code).digest('hex');
}
