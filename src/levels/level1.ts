import type { Level } from '../types';
import { BG, COL } from '../constants';

/**
 * Level 1 – "An Honest Level"
 *
 * There is a gap in the floor. A handy bridge sits above it.
 * The bridge collapses before the player can use it.
 * Spikes pop out of the right side as soon as they land.
 */
export const level1: Level = {
  id: 1,
  name: 'Still Water',
  subtitle: "nothing lurks beneath the surface :)",
  bgColor: BG.LEVEL_1,

  playerStart: { x: 80, y: 414 },
  exit:        { x: 740, y: 404 },

  platforms: [
    // 0 – left ground (x 0-450)
    { x: 225, y: 440, width: 450, height: 20, color: COL.GROUND },
    // 1 – right ground (x 550-800)
    { x: 675, y: 440, width: 250, height: 20, color: COL.GROUND },
    // 2 – collapsible bridge over the gap (surface y=370)
    { x: 500, y: 380, width: 110, height: 20, color: COL.PLATFORM_COLLAPSE },
  ],

  traps: [
    // Bridge collapses as soon as the player moves toward the gap
    { type: 'collapse',    platformIndex: 2, triggerX: 350, delayMs: 600 },
    // Spikes greet the player the moment they land on the right ground
    { type: 'spawnSpikes', x: 600, y: 418, count: 3, spacing: 26, triggerX: 560 },
  ],
};
