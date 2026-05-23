import type { Level } from '../types';
import { BG, COL } from '../constants';

/**
 * Level 9 – "Speed Run"
 *
 * Shortest level. Exit is basically visible from the start.
 * Controls reverse almost immediately. Spikes, ceiling, and a fake exit all
 * stack up in rapid succession. By now the player is so paranoid they'll
 * overthink every inch of the level.
 */
export const level9: Level = {
  id: 9,
  name: 'Last Cast',
  subtitle: "final throw. absolutely nothing can go wrong.",
  bgColor: BG.LEVEL_9,

  playerStart: { x: 80, y: 414 },
  exit:        { x: 720, y: 403 },   // visible from start, ground level

  platforms: [
    // 0 – ground left (x 0–530)
    { x: 265, y: 440, width: 530, height: 20, color: COL.GROUND },
    // 1 – ground right (x 650–800)
    { x: 725, y: 440, width: 150, height: 20, color: COL.GROUND },
    // 2 – collapsing bridge over the gap (x 540–640)
    { x: 590, y: 425, width: 100, height: 14, color: COL.PLATFORM_COLLAPSE },
  ],

  traps: [
    // Controls flip almost immediately — before the player has a feel for the level
    { type: 'reverseControls', triggerX: 120, durationMs: 5000 },
    // Bridge over the final gap collapses just as the player arrives
    { type: 'collapse', platformIndex: 2, triggerX: 450, delayMs: 500 },
    // First spike wave right after the start
    { type: 'spawnSpikes',     x: 210, y: 418, count: 2, spacing: 26, triggerX: 190 },
    // Ceiling drops in the middle of the run
    { type: 'fallingCeiling',  x: 360, startY: -30, width: 140, triggerX: 330 },
    // Second spike wave
    { type: 'spawnSpikes',     x: 460, y: 418, count: 3, spacing: 26, triggerX: 440 },
    // Fake exit just before the real one — absolutely cruel placement
    { type: 'fakeExit',        x: 650, y: 403 },
    // Spikes on the landing after the gap, right next to the real exit
    { type: 'spawnSpikes',     x: 680, y: 418, count: 2, spacing: 26, triggerX: 655 },
  ],
};
