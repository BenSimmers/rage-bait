import type { Level } from '../types';
import { BG, COL } from '../constants';

/**
 * Level 5 – "No Tricks"
 *
 * Flat ground, exit clearly at the far right.
 * Three separate spike waves, a reversed-controls trap mid-way,
 * and a ceiling block dropping right at the finish line.
 */
export const level5: Level = {
  id: 5,
  name: 'Calm Waters',
  subtitle: "crystal clear. no bait. none. none at all. :)",
  bgColor: BG.LEVEL_5,

  playerStart: { x: 80, y: 414 },
  exit:        { x: 720, y: 383 },   // on the raised exit ledge

  platforms: [
    // 0 – full ground
    { x: 400, y: 440, width: 800, height: 20, color: COL.GROUND },
    // 1 – exit ledge (player must hop up to reach the door)
    { x: 700, y: 416, width: 120, height: 20, color: COL.PLATFORM },
  ],

  traps: [
    // First spike wave — appears almost immediately
    { type: 'spawnSpikes',     x: 220, y: 418, count: 2, spacing: 26, triggerX: 200 },
    // Controls flip mid-course
    { type: 'reverseControls', triggerX: 310, durationMs: 5500 },
    // Second spike wave
    { type: 'spawnSpikes',     x: 400, y: 418, count: 3, spacing: 26, triggerX: 380 },
    // Third spike wave
    { type: 'spawnSpikes',     x: 560, y: 418, count: 2, spacing: 26, triggerX: 540 },
    // Ceiling block drops right over the exit ledge
    { type: 'fallingCeiling',  x: 700, startY: -30, width: 140, triggerX: 650 },
  ],
};
