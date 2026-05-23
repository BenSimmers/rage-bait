import type { Level } from '../types';
import { BG, COL } from '../constants';

/**
 * Level 4 – "The Tutorial"
 *
 * Everything you've learned is tested here.
 * Fake exit near the start. Controls reverse. Collapsing platforms.
 * Falling ceiling. Spike gauntlet. Real exit on a tiny platform at the end.
 */
export const level4: Level = {
  id: 4,
  name: 'Tackle Box',
  subtitle: "let's review your equipment! :)",
  bgColor: BG.LEVEL_4,

  playerStart: { x: 80, y: 414 },
  exit:        { x: 720, y: 174 },

  platforms: [
    // 0 – ground left (x 0–340)
    { x: 170, y: 440, width: 340, height: 20, color: COL.GROUND },
    // 1 – ground right (x 460–800)
    { x: 630, y: 440, width: 340, height: 20, color: COL.GROUND },
    // 2 – collapsible bridge over gap
    { x: 400, y: 400, width: 130, height: 20, color: COL.PLATFORM_COLLAPSE },
    // 3 – mid platform left (collapses)
    { x: 200, y: 320, width: 120, height: 20, color: COL.PLATFORM_COLLAPSE },
    // 4 – mid platform right (collapses)
    { x: 550, y: 320, width: 120, height: 20, color: COL.PLATFORM_COLLAPSE },
    // 5 – upper-left ledge (solid – where real exit lives)
    { x: 680, y: 200, width: 180, height: 20, color: COL.PLATFORM },
  ],

  traps: [
    // Fake exit near the start – looks very inviting
    { type: 'fakeExit', x: 150, y: 294 },

    // Controls flip once the player is safely past the bridge
    { type: 'reverseControls', triggerX: 500, durationMs: 7000 },

    // Bridge over the ground gap collapses
    { type: 'collapse', platformIndex: 2, triggerX: 310, delayMs: 1200 },

    // Both mid-platforms collapse
    { type: 'collapse', platformIndex: 3, triggerX: 140, delayMs: 700 },
    { type: 'collapse', platformIndex: 4, triggerX: 490, delayMs: 1500 },

    // Ceiling drops after the player has cleared onto platform 5
    { type: 'fallingCeiling', x: 550, startY: -30, width: 200, triggerX: 620 },

    // Spike gauntlet on the ground-right section
    { type: 'spawnSpikes', x: 500, y: 418, count: 5, spacing: 26, triggerX: 470 },
  ],
};
