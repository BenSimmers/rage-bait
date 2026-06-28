import Phaser from 'phaser';
import {
  GAME_HEIGHT,
  GAME_WIDTH,
  LEVELS_COUNT,
  COL,
} from '../constants';
import { LEVELS } from '../levels';
import type { Level, Platform } from '../types';
import { TrapSystem } from '../systems/TrapSystem';
import { PlayerController } from '../systems/PlayerController';

export class LevelScene extends Phaser.Scene {
  // ── state ──────────────────────────────────────────────────────────────────
  private levelIndex = 0;
  private deathCount = 0;
  private isDead     = false;
  private isWinning  = false;

  // ── physics objects ────────────────────────────────────────────────────────
  private player!: Phaser.Physics.Arcade.Image;
  private staticPlatforms!: Phaser.Physics.Arcade.StaticGroup;
  private spikeGroup!: Phaser.Physics.Arcade.StaticGroup;
  /** Ordered refs matching Level.platforms[] indices. */
  private platformImages: Phaser.Physics.Arcade.Image[] = [];

  // ── systems ────────────────────────────────────────────────────────────────
  private trapSystem!: TrapSystem;
  private playerController!: PlayerController;

  constructor() {
    super({ key: 'Level' });
  }

  // ─── Lifecycle ─────────────────────────────────────────────────────────────

  init(data: { levelIndex?: number; deathCount?: number }) {
    this.levelIndex     = data.levelIndex ?? 0;
    this.deathCount     = data.deathCount ?? 0;
    this.isDead         = false;
    this.isWinning      = false;
    this.platformImages = [];
  }

  create() {
    const level = LEVELS[this.levelIndex];

    // Background
    this.cameras.main.setBackgroundColor(level.bgColor);

    // Build world
    this.buildPlatforms(level);
    this.buildPlayer(level);

    // Spike group — populated by TrapSystem on activation
    this.spikeGroup = this.physics.add.staticGroup();
    this.physics.add.overlap(this.player, this.spikeGroup, () => this.killPlayer());

    // Colliders
    this.physics.add.collider(this.player, this.staticPlatforms);

    // Input
    const cursors = this.input.keyboard!.createCursorKeys();
    const jumpKey = this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);

    // Systems
    this.trapSystem = new TrapSystem({
      scene:           this,
      physics:         this.physics,
      player:          this.player,
      platformImages:  this.platformImages,
      spikeGroup:      this.spikeGroup,
      staticPlatforms: this.staticPlatforms,
      traps:           level.traps,
      playerStart:     level.playerStart,
      onDeath:         () => this.killPlayer(),
    });

    this.playerController = new PlayerController(
      this.player,
      cursors,
      jumpKey,
      () => this.trapSystem.controlsReversed,
    );

    this.buildExits(level);
    this.buildDeathZone();

    // HUD
    this.buildHUD(level);
  }

  update() {
    if (this.isDead || this.isWinning) return;

    this.checkFallDeath();
    this.trapSystem.update(this.player.x);
    this.playerController.update();
  }

  // ─── World building ────────────────────────────────────────────────────────

  private buildPlatforms(level: Level) {
    this.staticPlatforms = this.physics.add.staticGroup();

    level.platforms.forEach((plat: Platform) => {
      const img = this.staticPlatforms.create(
        plat.x, plat.y, 'pixel',
      ) as Phaser.Physics.Arcade.Image;

      img.setDisplaySize(plat.width, plat.height);
      img.setTint(plat.color ?? COL.GROUND);
      img.refreshBody();

      this.platformImages.push(img);
    });
  }

  private buildPlayer(level: Level) {
    this.player = this.physics.add.image(
      level.playerStart.x,
      level.playerStart.y,
      'player',
    );
    this.player.setCollideWorldBounds(true);
    (this.player.body as Phaser.Physics.Arcade.Body).setMaxVelocityY(900);
    // Extend the bottom bound far below the screen so the player falls to their
    // death through pits instead of being caught by the world boundary.
    this.physics.world.setBounds(0, 0, GAME_WIDTH, GAME_HEIGHT + 600);
  }

  private buildExits(level: Level) {
    const exitGroup = this.physics.add.staticGroup();

    // Real exit
    const realDoor = exitGroup.create(
      level.exit.x, level.exit.y, 'exit-door',
    ) as Phaser.Physics.Arcade.Image;
    realDoor.setData('fake', false);
    realDoor.refreshBody();

    // Fake exits (from trap definitions – rendered upfront as part of the scene)
    level.traps
      .filter(t => t.type === 'fakeExit')
      .forEach(t => {
        if (t.type !== 'fakeExit') return;
        const fake = exitGroup.create(t.x, t.y, 'exit-door') as Phaser.Physics.Arcade.Image;
        fake.setData('fake', true);
        fake.refreshBody();
      });

    this.physics.add.overlap(
      this.player,
      exitGroup,
      (_player, door) => {
        if (this.isDead || this.isWinning) return;
        const d = door as Phaser.Physics.Arcade.Image;
        if (d.getData('fake')) {
          this.trapSystem.triggerFakeExit(d);
        } else {
          this.progressLevel();
        }
      },
    );
  }

  private buildDeathZone() {
    // Invisible kill zone below the stage
    const zone = this.add.zone(GAME_WIDTH / 2, GAME_HEIGHT + 40, GAME_WIDTH, 20);
    this.physics.add.existing(zone, true);
    this.physics.add.overlap(this.player, zone, () => this.killPlayer());
  }

  private buildHUD(level: Level) {
    // Level name (top-left)
    this.add.text(10, 10, `LEVEL ${level.id}: ${level.name.toUpperCase()}`, {
      fontFamily: 'monospace',
      fontSize: '12px',
      color: '#555566',
    });

    // Subtitle (top-centre, italic feel)
    this.add.text(GAME_WIDTH / 2, 10, `"${level.subtitle}"`, {
      fontFamily: 'monospace',
      fontSize: '12px',
      color: '#444455',
    }).setOrigin(0.5, 0);

    // Death counter (top-right)
    this.add.text(GAME_WIDTH - 10, 10, `deaths: ${this.deathCount}`, {
      fontFamily: 'monospace',
      fontSize: '12px',
      color: '#aa4444',
    }).setOrigin(1, 0);
  }

  // ─── Input ─────────────────────────────────────────────────────────────────

  // ─── Death / Win ───────────────────────────────────────────────────────────

  private checkFallDeath() {
    if (this.player.y > GAME_HEIGHT + 30) {
      this.killPlayer();
    }
  }

  killPlayer() {
    if (this.isDead || this.isWinning) return;
    this.isDead = true;
    this.deathCount++;

    // Tint player red, camera shake
    this.player.setTint(0xff0000);
    this.cameras.main.shake(300, 0.012);

    // "YOU DIED" overlay
    const overlay = this.add.rectangle(
      GAME_WIDTH / 2, GAME_HEIGHT / 2,
      GAME_WIDTH, GAME_HEIGHT,
      0x000000, 0,
    ).setDepth(20);

    this.tweens.add({
      targets: overlay,
      fillAlpha: 0.65,
      duration: 400,
    });

    const deaths  = this.deathCount;
    const epitaph = deaths === 1
      ? 'hook, line, and sinker.'
      : deaths < 5
        ? `death #${deaths}. you took the bait :)`
        : deaths < 10
          ? `death #${deaths}. the fish is you.`
          : deaths < 20
            ? `death #${deaths}. certified chum.`
            : deaths < 50
              ? `death #${deaths}. thrown back again.`
              : `death #${deaths}. you ARE the bait now.`;

    this.time.delayedCall(350, () => {
      this.add.text(GAME_WIDTH / 2, GAME_HEIGHT / 2 - 30, 'CAUGHT.', {
        fontFamily: 'monospace',
        fontSize: '56px',
        color: '#00ddbb',
        stroke: '#000',
        strokeThickness: 6,
      }).setOrigin(0.5).setDepth(21);

      this.add.text(GAME_WIDTH / 2, GAME_HEIGHT / 2 + 30, epitaph, {
        fontFamily: 'monospace',
        fontSize: '18px',
        color: '#77aaaa',
      }).setOrigin(0.5).setDepth(21);

      this.add.text(GAME_WIDTH / 2, GAME_HEIGHT / 2 + 70, 'SPACE to cast again   R to quit', {
        fontFamily: 'monospace',
        fontSize: '14px',
        color: '#666666',
      }).setOrigin(0.5).setDepth(21);

      this.input.keyboard!.once('keydown-SPACE', () => {
        this.scene.restart({ levelIndex: this.levelIndex, deathCount: this.deathCount });
      });
      this.input.keyboard!.once('keydown-R', () => {
        this.scene.start('Title');
      });
    });
  }

  private progressLevel() {
    if (this.isWinning) return;
    this.isWinning = true;

    this.cameras.main.flash(300, 255, 215, 0);

    const isLast = this.levelIndex >= LEVELS_COUNT - 1;

    this.time.delayedCall(300, () => {
      const overlay = this.add.rectangle(
        GAME_WIDTH / 2, GAME_HEIGHT / 2,
        GAME_WIDTH, GAME_HEIGHT,
        0x000000, 0.6,
      ).setDepth(20);
      void overlay;

      this.add.text(GAME_WIDTH / 2, GAME_HEIGHT / 2 - 40, isLast ? 'certified angler. kinda.' : 'reeled it in.', {
        fontFamily: 'monospace',
        fontSize: '44px',
        color: '#00ddbb',
        stroke: '#000',
        strokeThickness: 6,
      }).setOrigin(0.5).setDepth(21);

      if (!isLast) {
        this.add.text(GAME_WIDTH / 2, GAME_HEIGHT / 2 + 20, 'SPACE to cast again', {
          fontFamily: 'monospace',
          fontSize: '16px',
          color: '#aaaaaa',
        }).setOrigin(0.5).setDepth(21);

        this.input.keyboard!.once('keydown-SPACE', () => {
          this.scene.start('Level', {
            levelIndex: this.levelIndex + 1,
            deathCount: this.deathCount,
          });
        });
      } else {
        this.add.text(GAME_WIDTH / 2, GAME_HEIGHT / 2 + 20, `${this.deathCount} deaths. thrown back every time.`, {
          fontFamily: 'monospace',
          fontSize: '16px',
          color: '#559999',
        }).setOrigin(0.5).setDepth(21);

        this.add.text(GAME_WIDTH / 2, GAME_HEIGHT / 2 + 50, 'R to return to title', {
          fontFamily: 'monospace',
          fontSize: '14px',
          color: '#666666',
        }).setOrigin(0.5).setDepth(21);

        this.input.keyboard!.once('keydown-R', () => this.scene.start('Title'));
      }
    });
  }
}
