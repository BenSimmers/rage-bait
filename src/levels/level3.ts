import type { Level } from '../types';
import { BG, COL } from '../constants';

/**
 * Level 3 – "Trust Nobody"
 *
 * A staircase of collapsible platforms leads upward.
 * A ceiling block drops when the player reaches the middle tier.
 * Spikes rise on the final approach to the exit.
 */
export const level3: Level = {
  id: 3,
  name: 'The Deep End',
  subtitle: "just keep swimming. nothing will happen. :)",
  bgColor: BG.LEVEL_3,

  playerStart: { x: 80, y: 414 },
  exit:        { x: 700, y: 254 },

  platforms: [
    // 0 – ground left (x 0–160, safe start)
    { x: 80,  y: 440, width: 160, height: 20, color: COL.GROUND },
    // 1 – first step
    { x: 220, y: 360, width: 110, height: 20, color: COL.PLATFORM_COLLAPSE },
    // 2 – second step (collapses)
    { x: 390, y: 290, width: 110, height: 20, color: COL.PLATFORM_COLLAPSE },
    // 3 – third step (collapses)
    { x: 560, y: 220, width: 110, height: 20, color: COL.PLATFORM_COLLAPSE },
    // 4 – exit ledge (solid — if they actually make it)
    { x: 700, y: 280, width: 160, height: 20, color: COL.PLATFORM },
    // 5 – crumble tile A — looks like ground, disappears underfoot
    { x: 255, y: 440, width: 150, height: 20, color: COL.GROUND },
    // 6 – ground mid (small safe island)
    { x: 365, y: 440, width:  70, height: 20, color: COL.GROUND },
    // 7 – crumble tile B — same trick, second section
    { x: 455, y: 440, width: 120, height: 20, color: COL.GROUND },
    // 8 – ground right (safe exit side)
    { x: 650, y: 440, width: 300, height: 20, color: COL.GROUND },
  ],

  traps: [
    { type: 'collapse', platformIndex: 1, triggerX: 160,  delayMs: 700 },
    { type: 'collapse', platformIndex: 2, triggerX: 330,  delayMs: 600 },
    { type: 'collapse', platformIndex: 3, triggerX: 500,  delayMs: 500 },

    // Floor crumble tiles — indistinguishable from solid ground until you step on them
    { type: 'crumble', platformIndex: 5, delayMs: 100 },
    { type: 'crumble', platformIndex: 7, delayMs: 100 },

    // A big ceiling block drops when the player reaches the second stair
    { type: 'fallingCeiling', x: 390, startY: -30, width: 160, triggerX: 320 },

    // Spikes on the exit ledge
    { type: 'spawnSpikes', x: 630, y: 258, count: 3, spacing: 26, triggerX: 600 },
  ],
};
