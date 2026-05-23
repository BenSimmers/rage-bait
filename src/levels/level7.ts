import type { Level } from '../types';
import { BG, COL } from '../constants';

/**
 * Level 7 – "Two Doors"
 *
 * Player spawns in the middle. Two identical doors are visible — one on each
 * side. The right door is fake (and dangerous). The real exit is on the left.
 * Controls reverse when the player heads right, making the backtrack painful.
 */
export const level7: Level = {
  id: 7,
  name: 'Two Lures',
  subtitle: "pick one. wrong lure incoming.",
  bgColor: BG.LEVEL_7,

  playerStart: { x: 400, y: 414 },
  exit:        { x: 130, y: 283 },  // left door, on left platform (surface y=310)

  platforms: [
    // 0 – full ground
    { x: 400, y: 440, width: 800, height: 20, color: COL.GROUND },
    // 1 – left platform (holds real exit)  surface y=310
    { x: 130, y: 320, width: 130, height: 20, color: COL.PLATFORM },
    // 2 – right platform (holds fake exit)  surface y=310
    { x: 670, y: 320, width: 130, height: 20, color: COL.PLATFORM },
  ],

  traps: [
    // Fake door on the right — looks identical to the real one
    { type: 'fakeExit',        x: 670, y: 283 },
    // Spikes guard the right path
    { type: 'spawnSpikes',     x: 530, y: 418, count: 4, spacing: 26, triggerX: 510 },
    // Ceiling drops right on the fake door
    { type: 'fallingCeiling',  x: 670, startY: -30, width: 150, triggerX: 610 },
    // Controls reverse once the player commits to going right
    { type: 'reverseControls', triggerX: 500, durationMs: 7000 },
  ],
};
