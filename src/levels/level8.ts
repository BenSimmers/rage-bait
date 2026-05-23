import type { Level } from '../types';
import { BG, COL } from '../constants';

/**
 * Level 8 – "The Shortcut"
 *
 * An elevated platform path promises a faster route to the top-right exit.
 * Every elevated platform collapses; a ceiling also drops midway up.
 * A fake exit sits invitingly at the top of the shortcut.
 * The ground has a 100px gap — jumpable, but just barely once controls flip.
 * The real exit is at the far right on the ground.
 */
export const level8: Level = {
  id: 8,
  name: 'Fast Current',
  subtitle: "take the shortcut stream. totally safe.",
  bgColor: BG.LEVEL_8,

  playerStart: { x: 80, y: 414 },
  exit:        { x: 760, y: 403 },  // far right, ground level

  platforms: [
    // 0 – ground left (x 0–380)
    { x: 190, y: 440, width: 380, height: 20, color: COL.GROUND },
    // 1 – ground right (x 480–800)
    { x: 640, y: 440, width: 320, height: 20, color: COL.GROUND },
    // 2 – elevated A (collapses) surface y=340
    { x: 230, y: 350, width: 110, height: 20, color: COL.PLATFORM_COLLAPSE },
    // 3 – elevated B (collapses) surface y=270
    { x: 380, y: 280, width: 110, height: 20, color: COL.PLATFORM_COLLAPSE },
    // 4 – elevated C (collapses) surface y=200
    { x: 530, y: 210, width: 110, height: 20, color: COL.PLATFORM_COLLAPSE },
    // 5 – top landing (solid) – fake exit lives here
    { x: 670, y: 200, width: 110, height: 20, color: COL.PLATFORM },
    // 6 – collapsing bridge over the ground gap (level 1 callback)
    { x: 430, y: 426, width: 80, height: 14, color: COL.PLATFORM_COLLAPSE },
  ],

  traps: [
    // Elevated path collapses in sequence
    { type: 'collapse',       platformIndex: 2, triggerX: 170, delayMs: 650 },
    { type: 'collapse',       platformIndex: 3, triggerX: 320, delayMs: 550 },
    { type: 'collapse',       platformIndex: 4, triggerX: 470, delayMs: 450 },
    // Ceiling drops at the mid-section of the shortcut
    { type: 'fallingCeiling', x: 380, startY: -30, width: 180, triggerX: 320 },
    // Tempting fake exit at the top
    { type: 'fakeExit',       x: 670, y: 173 },
    // Even the "safe" ground path has a collapsing bridge — echoes level 1
    { type: 'collapse',       platformIndex: 6, triggerX: 290, delayMs: 600 },
    // Controls reverse on the far right — just as the real exit is in sight
    { type: 'reverseControls', triggerX: 600, durationMs: 5000 },
    // Spikes on the right ground section near the real exit
    { type: 'spawnSpikes',    x: 690, y: 418, count: 3, spacing: 26, triggerX: 660 },
  ],
};
