import type { Level } from '../types';
import { BG, COL } from '../constants';

/**
 * Level 5 – "Calm Waters"
 *
 * Two gaps in the ground. Controls reverse 60 px before the first pit —
 * the reversal IS the puzzle; every jump must be made with flipped controls.
 * Spikes guard each landing. A ceiling drops at the exit.
 */
export const level5: Level = {
  id: 5,
  name: 'Calm Waters',
  subtitle: "crystal clear. no bait. none. none at all. :)",
  bgColor: BG.LEVEL_5,

  playerStart: { x: 80, y: 414 },
  exit:        { x: 720, y: 383 },   // on the exit ledge, right side

  platforms: [
    // 0 – ground left (x 0–260)
    { x: 130, y: 440, width: 260, height: 20, color: COL.GROUND },
    // 1 – ground mid (x 360–500)
    { x: 430, y: 440, width: 140, height: 20, color: COL.GROUND },
    // 2 – ground right (x 590–800)
    { x: 695, y: 440, width: 210, height: 20, color: COL.GROUND },
    // 3 – exit ledge (surface y=400)
    { x: 720, y: 410, width: 120, height: 20, color: COL.PLATFORM },
  ],

  traps: [
    // Controls flip 60 px before pit 1 — player must jump across with reversed controls
    { type: 'reverseControls', triggerX: 200, durationMs: 7000 },
    // Spikes greet the landing on mid section after pit 1
    { type: 'spawnSpikes', x: 380, y: 418, count: 2, spacing: 26, triggerX: 360 },
    // Spikes on right ground after pit 2
    { type: 'spawnSpikes', x: 610, y: 418, count: 3, spacing: 26, triggerX: 590 },
    // Ceiling drops over the exit ledge
    { type: 'fallingCeiling', x: 720, startY: -30, width: 140, triggerX: 670 },
  ],
};
