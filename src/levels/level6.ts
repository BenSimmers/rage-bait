import type { Level } from '../types';
import { BG, COL } from '../constants';

/**
 * Level 6 – "Stairway to Heaven"
 *
 * A zigzag staircase climbs to the exit at the top-right.
 * Every other step collapses.
 * A ceiling block falls on the upper section.
 * Spikes wait on the final landing.
 */
export const level6: Level = {
  id: 6,
  name: 'Upstream',
  subtitle: "swim up! the net is right there! :)",
  bgColor: BG.LEVEL_6,

  playerStart: { x: 80, y: 414 },
  exit:        { x: 730, y: 93 },   // top-right landing, surface y=120

  platforms: [
    // 0 – ground left
    { x: 100, y: 440, width: 200, height: 20, color: COL.GROUND },
    // 1 – step 1 (collapses) surface y=360
    { x: 240, y: 370, width: 100, height: 20, color: COL.PLATFORM_COLLAPSE },
    // 2 – step 2 (solid) surface y=290
    { x: 370, y: 300, width: 100, height: 20, color: COL.PLATFORM },
    // 3 – step 3 (collapses) surface y=220
    { x: 490, y: 230, width: 100, height: 20, color: COL.PLATFORM_COLLAPSE },
    // 4 – step 4 (solid) surface y=150
    { x: 610, y: 160, width: 100, height: 20, color: COL.PLATFORM },
    // 5 – top landing (solid) surface y=120
    { x: 720, y: 130, width: 160, height: 20, color: COL.PLATFORM },
    // 6 – ground right (catch-all if player falls from top)
    { x: 690, y: 440, width: 220, height: 20, color: COL.GROUND },
  ],

  traps: [
    { type: 'collapse',       platformIndex: 1, triggerX: 180, delayMs: 700 },
    { type: 'collapse',       platformIndex: 3, triggerX: 430, delayMs: 600 },
    // Decoy exit on the first solid step — looks like a shortcut
    { type: 'fakeExit',       x: 370, y: 273 },
    // Ceiling drops when the player reaches step 4
    // { type: 'fallingCeiling', x: 610, startY: -30, width: 150, triggerX: 555 },
    // Spikes rise on the top landing just before the door
    { type: 'spawnSpikes',    x: 650, y: 108, count: 3, spacing: 26, triggerX: 630 },
  ],
};
