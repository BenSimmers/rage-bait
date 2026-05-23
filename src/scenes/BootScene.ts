import Phaser from 'phaser';
import { COL, GAME_HEIGHT, GAME_WIDTH } from '../constants';

/**
 * BootScene — runs once at startup.
 * Generates all textures programmatically so we need zero external art assets.
 */
export class BootScene extends Phaser.Scene {
  constructor() {
    super({ key: 'Boot' });
  }

  create() {
    const gfx = this.make.graphics({ x: 0, y: 0 });

    // pixel 
    // 1×1 white pixel — tinted + scaled for platforms / walls / ceilings
    gfx.clear();
    gfx.fillStyle(0xffffff);
    gfx.fillRect(0, 0, 1, 1);
    gfx.generateTexture('pixel', 1, 1);

    // player ────────────────────────────────────────────────────────────────
    // 24×36 character with a head, body and two eyes
    gfx.clear();
    // body
    gfx.fillStyle(COL.PLAYER);
    gfx.fillRect(4, 10, 16, 26);
    // head
    gfx.fillStyle(COL.PLAYER_HEAD);
    gfx.fillRect(5, 0, 14, 14);
    // left eye
    gfx.fillStyle(0xffffff);
    gfx.fillRect(7, 3, 4, 4);
    // right eye
    gfx.fillRect(13, 3, 4, 4);
    // pupils
    gfx.fillStyle(0x111111);
    gfx.fillRect(8, 4, 2, 2);
    gfx.fillRect(14, 4, 2, 2);
    gfx.generateTexture('player', 24, 36);

    // spike 
    // 16×20 upward-pointing triangle
    gfx.clear();
    gfx.fillStyle(COL.SPIKE);
    gfx.fillTriangle(8, 0, 0, 20, 16, 20);
    // darker inner for metallic fishhook feel
    gfx.fillStyle(0x888888);
    gfx.fillTriangle(8, 4, 3, 18, 13, 18);
    gfx.generateTexture('spike', 16, 20);

    // exit-door ─────────────────────────────────────────────────────────────
    // 36×54 golden door with dark interior and knob
    gfx.clear();
    // frame
    gfx.fillStyle(COL.EXIT);
    gfx.fillRect(0, 0, 36, 54);
    // door panel
    gfx.fillStyle(COL.EXIT_DOOR);
    gfx.fillRect(4, 14, 28, 40);
    // arch cutout at top
    gfx.fillStyle(COL.EXIT);
    gfx.fillRect(4, 4, 28, 14);
    gfx.fillStyle(COL.EXIT_DOOR);
    gfx.fillRect(8, 6, 20, 14);
    // knob
    gfx.fillStyle(COL.EXIT);
    gfx.fillCircle(26, 38, 3);
    // "EXIT" indicator bar across the top
    gfx.fillStyle(0xffffff, 0.6);
    gfx.fillRect(4, 4, 28, 4);
    gfx.generateTexture('exit-door', 36, 54);

    // title-bg ──────────────────────────────────────────────────────────────
    // Gradient-like backdrop for the title screen
    gfx.clear();
    gfx.fillStyle(0x0d0d1a);
    gfx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
    gfx.generateTexture('title-bg', GAME_WIDTH, GAME_HEIGHT);

    gfx.destroy();

    this.scene.start('Title');
  }
}
