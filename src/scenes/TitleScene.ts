import Phaser from 'phaser';
import { GAME_HEIGHT, GAME_WIDTH } from '../constants';
import { LEVELS } from '../levels';

// 3-column × 3-row grid
const COLS       = 3;
const PILL_W     = 210;
const PILL_H     = 42;
const GRID_LEFT  = 95;    // left edge of leftmost pill centre
const GRID_TOP   = 240;   // centre y of first row
const ROW_GAP    = 58;
const COL_GAP    = 305;

export class TitleScene extends Phaser.Scene {
  constructor() {
    super({ key: 'Title' });
  }

  create() {
    this.add.image(GAME_WIDTH / 2, GAME_HEIGHT / 2, 'title-bg');

    // ── title ─────────────────────────────────────────────────────────────────
    this.add.text(GAME_WIDTH / 2, 60, 'RAGE BAIT', {
      fontFamily: 'monospace',
      fontSize: '72px',
      color: '#00ddbb',
      stroke: '#000000',
      strokeThickness: 7,
    }).setOrigin(0.5);

    this.add.text(GAME_WIDTH / 2, 122, "a game that's definitely not trying to hook you", {
      fontFamily: 'monospace',
      fontSize: '13px',
      color: '#336655',
    }).setOrigin(0.5);

    // ── level grid ────────────────────────────────────────────────────────────
    this.add.text(GAME_WIDTH / 2, 175, 'PICK YOUR POND', {
      fontFamily: 'monospace',
      fontSize: '13px',
      color: '#555566',
    }).setOrigin(0.5);

    LEVELS.forEach((level, i) => {
      const col = i % COLS;
      const row = Math.floor(i / COLS);
      const x   = GRID_LEFT + col * COL_GAP;
      const y   = GRID_TOP  + row * ROW_GAP;

      const pill = this.add.rectangle(x, y, PILL_W, PILL_H, 0x1e1e44)
        .setInteractive({ useHandCursor: true });

      this.add.text(x - PILL_W / 2 + 10, y - 8, `${level.id}.`, {
        fontFamily: 'monospace',
        fontSize: '13px',
        color: '#ffd700',
      }).setOrigin(0, 0.5);

      this.add.text(x - PILL_W / 2 + 36, y - 8, level.name.toUpperCase(), {
        fontFamily: 'monospace',
        fontSize: '12px',
        color: '#cccccc',
      }).setOrigin(0, 0.5);

      this.add.text(x - PILL_W / 2 + 36, y + 8, `"${level.subtitle}"`, {
        fontFamily: 'monospace',
        fontSize: '9px',
        color: '#555566',
      }).setOrigin(0, 0.5);

      pill.on('pointerover',  () => pill.setFillStyle(0x2e2e66));
      pill.on('pointerout',   () => pill.setFillStyle(0x1e1e44));
      pill.on('pointerdown',  () => this.startLevel(i));
    });

    // ── press space ───────────────────────────────────────────────────────────
    const prompt = this.add.text(GAME_WIDTH / 2, 418, 'PRESS SPACE to cast off', {
      fontFamily: 'monospace',
      fontSize: '14px',
      color: '#ffffff',
    }).setOrigin(0.5);

    this.tweens.add({
      targets: prompt,
      alpha: 0.1,
      duration: 700,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });

    this.input.keyboard!.once('keydown-SPACE', () => this.startLevel(0));

    // ── controls hint ─────────────────────────────────────────────────────────
    this.add.text(GAME_WIDTH / 2, 440, '← → to swim   ↑ or SPACE to jump   (won\'t save you)', {
      fontFamily: 'monospace',
      fontSize: '11px',
      color: '#444455',
    }).setOrigin(0.5);
  }

  private startLevel(index: number) {
    this.scene.start('Level', { levelIndex: index, deathCount: 0 });
  }
}

