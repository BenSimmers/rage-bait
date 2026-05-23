import type { Level } from '../types';
import { BG, COL } from '../constants';

/**
 * Level 2 – "So Close"
 *
 * A fake exit sits prominently near the top-right.
 * Controls reverse the moment the player passes the midpoint.
 * The real exit is up a staircase of platforms on the far left wall.
 */
export const level2: Level = {
  id: 2,
  name: "Gone Fishin'",
  subtitle: "cast your line. the exit's right there.",
  bgColor: BG.LEVEL_2,

  playerStart: { x: 80, y: 414 },
  exit:        { x: 80, y: 254 },   // far-left, elevated — you have to backtrack

  platforms: [
    // 0 – full ground
    { x: 400, y: 440, width: 800, height: 20, color: COL.GROUND },
    // 1 – first step (left side)
    { x: 200, y: 350, width: 120, height: 20, color: COL.PLATFORM },
    // 2 – second step (left side, higher)
    { x: 140, y: 270, width: 100, height: 20, color: COL.PLATFORM },
    // 3 – wide platform on the right (where fake exit lives)
    { x: 600, y: 330, width: 200, height: 20, color: COL.PLATFORM },
  ],

  traps: [
    // Fake exit door right where the player is headed
    { type: 'fakeExit', x: 660, y: 304 },
    // Controls reverse as soon as the player moves toward the fake exit
    { type: 'reverseControls', triggerX: 380, durationMs: 8000 },
    // Floor spikes appear behind the player on the right
    { type: 'spawnSpikes', x: 480, y: 418, count: 4, spacing: 26, triggerX: 460 },
  ],
};
