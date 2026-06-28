export interface Platform {
  /** Centre X */
  x: number;
  /** Centre Y */
  y: number;
  width: number;
  height: number;
  /** Numeric tint (e.g. 0x3d8b3d) */
  color?: number;
}

// ─── Trap union ──────────────────────────────────────────────────────────────

export interface CollapseTrap {
  type: 'collapse';
  /** Index into Level.platforms – the one that falls. */
  platformIndex: number;
  /** Activate when player.x exceeds this value. */
  triggerX: number;
  /** Delay (ms) between trigger and the fall beginning. */
  delayMs?: number;
}

export interface SpawnSpikesTrap {
  type: 'spawnSpikes';
  /** X centre of the leftmost spike. */
  x: number;
  /** Y centre of the spikes (usually just above the floor surface). */
  y: number;
  count: number;
  spacing: number;
  triggerX: number;
}

export interface ReverseControlsTrap {
  type: 'reverseControls';
  triggerX: number;
  durationMs: number;
}

export interface FakeExitTrap {
  type: 'fakeExit';
  x: number;
  y: number;
}

export interface FallingCeilingTrap {
  type: 'fallingCeiling';
  /** X centre of the falling block. */
  x: number;
  /** Starting Y (will be off-screen above, e.g. -30). */
  startY: number;
  width: number;
  triggerX: number;
}

export interface CrumbleTrap {
  type: 'crumble';
  /** Index into Level.platforms – the floor tile that dissolves underfoot. */
  platformIndex: number;
  /** Delay (ms) from first contact until the tile falls. */
  delayMs?: number;
}

export type Trap =
  | CollapseTrap
  | SpawnSpikesTrap
  | ReverseControlsTrap
  | FakeExitTrap
  | FallingCeilingTrap
  | CrumbleTrap;

/** Runtime version – each trap gets a `used` flag so it fires only once. */
export type ActiveTrap = Trap & { used: boolean };

// ─── Level ───────────────────────────────────────────────────────────────────

export interface Level {
  id: number;
  name: string;
  subtitle: string;
  bgColor: string;
  playerStart: { x: number; y: number };
  /** The REAL exit door centre. */
  exit: { x: number; y: number };
  platforms: Platform[];
  traps: Trap[];
}
