import Phaser from 'phaser';
import { COL, GAME_HEIGHT, GAME_WIDTH } from '../constants';
import type {
    ActiveTrap,
    CollapseTrap,
    CrumbleTrap,
    FallingCeilingTrap,
    SpawnSpikesTrap,
    Trap,
} from '../types';

//  Troll messages
const COLLAPSE_MSGS  = ['bait.', 'hook, line, and sinker.', 'reeled in :)', 'caught.'];
const SPIKE_MSGS     = ['hooked.', 'schooled.', 'fishy.', 'net negative.'];
const REVERSE_MSGS   = ['upstream now :)', 'current reversed bestie', 'against the current :)', 'swim backwards'];
const FAKE_EXIT_MSGS = ['wrong lure lol', 'not that dock bestie', 'bait taken :)', 'nibble :)'];
const CEILING_MSGS   = ['depth charge.', 'something dropped :)', 'net drop.', 'from above :)'];
const CRUMBLE_MSGS   = ['rotten deck.', 'flaky floor :)', 'sinking feeling.', 'ground zero.'];

function pick<T>(arr: T[]): T {
    return arr[Math.floor(Math.random() * arr.length)];
}

export interface TrapSystemDeps {
    scene: Phaser.Scene;
    physics: Phaser.Physics.Arcade.ArcadePhysics;
    player: Phaser.Physics.Arcade.Image;
    platformImages: Phaser.Physics.Arcade.Image[];
    spikeGroup: Phaser.Physics.Arcade.StaticGroup;
    staticPlatforms: Phaser.Physics.Arcade.StaticGroup;
    traps: Trap[];
    playerStart: { x: number; y: number };
    onDeath: () => void;
}

export class TrapSystem {
    private scene: Phaser.Scene;
    private physics: Phaser.Physics.Arcade.ArcadePhysics;
    private player: Phaser.Physics.Arcade.Image;
    private platformImages: Phaser.Physics.Arcade.Image[];
    private spikeGroup: Phaser.Physics.Arcade.StaticGroup;
    private staticPlatforms: Phaser.Physics.Arcade.StaticGroup;
    private playerStart: { x: number; y: number };
    private onDeath: () => void;

    private activeTraps: ActiveTrap[] = [];
    private trollText: Phaser.GameObjects.Text | null = null;
    private reversedIcon: Phaser.GameObjects.Text | null = null;
    private _controlsReversed = false;

    get controlsReversed(): boolean {
        return this._controlsReversed;
    }

    constructor(deps: TrapSystemDeps) {
        this.scene = deps.scene;
        this.physics = deps.physics;
        this.player = deps.player;
        this.platformImages = deps.platformImages;
        this.spikeGroup = deps.spikeGroup;
        this.staticPlatforms = deps.staticPlatforms;
        this.playerStart = deps.playerStart;
        this.onDeath = deps.onDeath;
        this.activeTraps = deps.traps.map(t => ({ ...t, used: false }));
    }

    //  Called from LevelScene.update 

    update(playerX: number) {
        const playerBody = this.player.body as Phaser.Physics.Arcade.Body;

        for (const trap of this.activeTraps) {
            if (trap.used) continue;

            if ('triggerX' in trap && playerX > trap.triggerX) {
                trap.used = true;
                this.activate(trap);
            } else if (trap.type === 'crumble') {
                const img = this.platformImages[trap.platformIndex];
                if (!img || !img.active) continue;
                const platBody = img.body as Phaser.Physics.Arcade.StaticBody;
                const standingOn =
                    Math.abs(playerBody.bottom - platBody.top) < 8 &&
                    playerBody.right > platBody.left &&
                    playerBody.left  < platBody.right;
                if (standingOn) {
                    trap.used = true;
                    this.activateCrumble(trap);
                }
            }
        }
    }

    //  Called from buildExits overlap callback

    triggerFakeExit(door: Phaser.Physics.Arcade.Image) {
        this.activeTraps
            .filter(tr => tr.type === 'fakeExit' && !tr.used)
            .forEach(tr => { tr.used = true; });

        this.showTroll(pick(FAKE_EXIT_MSGS), door.x, door.y - 50, 2000);

        this.scene.time.delayedCall(400, () => {
            this.player.setPosition(this.playerStart.x, this.playerStart.y);
            (this.player.body as Phaser.Physics.Arcade.Body).setVelocity(0, 0);
        });
    }

    //  Trap dispatch

    private activate(trap: ActiveTrap) {
        switch (trap.type) {
            case 'collapse': return this.activateCollapse(trap);
            case 'spawnSpikes': return this.activateSpawnSpikes(trap);
            case 'reverseControls': return this.activateReverseControls(trap);
            case 'fallingCeiling': return this.activateFallingCeiling(trap);
            case 'fakeExit': break; // handled via overlap callback
            case 'crumble': return this.activateCrumble(trap);
        }
    }

    // ── collapse

    private activateCollapse(trap: CollapseTrap) {
        const img = this.platformImages[trap.platformIndex];
        if (!img || !img.active) return;

        this.showTroll(pick(COLLAPSE_MSGS), img.x, img.y - 30);

        const delay = trap.delayMs ?? 500;

        this.scene.tweens.add({
            targets: img,
            x: { from: img.x - 5, to: img.x + 5 },
            duration: 80,
            yoyo: true,
            repeat: Math.floor(delay / 160),
            ease: 'Linear',
            onComplete: () => {
                this.scene.tweens.add({
                    targets: img,
                    y: GAME_HEIGHT + 60,
                    duration: 600,
                    ease: 'Cubic.easeIn',
                    onUpdate: () => {
                        const sb = img.body as Phaser.Physics.Arcade.StaticBody;
                        sb.reset(img.x, img.y);
                    },
                    onComplete: () => { img.destroy(); },
                });
            },
        });
    }

    // ── spawnSpikes

    private activateSpawnSpikes(trap: SpawnSpikesTrap) {
        this.showTroll(pick(SPIKE_MSGS), trap.x, trap.y - 40);

        for (let i = 0; i < trap.count; i++) {
            const sx = trap.x + i * trap.spacing;
            const spike = this.spikeGroup.create(sx, trap.y + 30, 'spike') as Phaser.Physics.Arcade.Image;
            spike.refreshBody();

            this.scene.tweens.add({
                targets: spike,
                y: trap.y,
                duration: 200,
                ease: 'Back.easeOut',
                onComplete: () => {
                    (spike.body as Phaser.Physics.Arcade.StaticBody).reset(spike.x, spike.y);
                },
            });
        }
    }

    // ── reverseControls

    private activateReverseControls(trap: { durationMs: number }) {
        if (this._controlsReversed) return;
        this._controlsReversed = true;

        this.showTroll(pick(REVERSE_MSGS), GAME_WIDTH / 2, 60, trap.durationMs);

        this.reversedIcon = this.scene.add.text(GAME_WIDTH / 2, 40, '← UPSTREAM NOW →', {
            fontFamily: 'monospace',
            fontSize: '16px',
            color: '#ff4444',
            stroke: '#000000',
            strokeThickness: 3,
        }).setOrigin(0.5).setDepth(10);

        this.scene.tweens.add({
            targets: this.reversedIcon,
            alpha: 0.2,
            duration: 400,
            yoyo: true,
            repeat: -1,
        });

        this.scene.time.delayedCall(trap.durationMs, () => {
            this._controlsReversed = false;
            this.reversedIcon?.destroy();
            this.reversedIcon = null;
        });
    }

    // ── crumble

    private activateCrumble(trap: CrumbleTrap) {
        const img = this.platformImages[trap.platformIndex];
        if (!img || !img.active) return;

        this.showTroll(pick(CRUMBLE_MSGS), img.x, img.y - 30);

        const delay = trap.delayMs ?? 300;

        // Shake faster than collapse so it feels more urgent
        this.scene.tweens.add({
            targets: img,
            x: { from: img.x - 3, to: img.x + 3 },
            duration: 40,
            yoyo: true,
            repeat: Math.floor(delay / 100),
            ease: 'Linear',
            onComplete: () => {
                this.scene.tweens.add({
                    targets: img,
                    y: GAME_HEIGHT + 60,
                    duration: 400,
                    ease: 'Cubic.easeIn',
                    onUpdate: () => {
                        const sb = img.body as Phaser.Physics.Arcade.StaticBody;
                        sb.reset(img.x, img.y);
                    },
                    onComplete: () => { img.destroy(); },
                });
            },
        });
    }

    // ── fallingCeiling

    private activateFallingCeiling(trap: FallingCeilingTrap) {
        this.showTroll(pick(CEILING_MSGS), trap.x, 80);

        const block = this.physics.add.image(trap.x, trap.startY, 'pixel');
        block.setDisplaySize(trap.width, 36);
        block.setTint(COL.CEILING);

        const body = block.body as Phaser.Physics.Arcade.Body;
        body.setAllowGravity(false);
        body.setVelocityY(280);

        const killOverlap = this.physics.add.overlap(this.player, block, () => this.onDeath());

        let stopCollider: Phaser.Physics.Arcade.Collider;
        stopCollider = this.physics.add.collider(block, this.staticPlatforms, () => {
            body.setVelocityY(0);
            body.setImmovable(true);
            stopCollider.destroy();
            killOverlap.destroy();
        });
    }

    //  Troll message

    private showTroll(msg: string, x: number, y: number, duration = 1800) {
        this.trollText?.destroy();
        this.trollText = this.scene.add.text(x, y, msg, {
            fontFamily: 'monospace',
            fontSize: '15px',
            color: '#ff8888',
            stroke: '#000000',
            strokeThickness: 3,
        }).setOrigin(0.5).setDepth(15).setAlpha(0);

        this.scene.tweens.add({
            targets: this.trollText,
            alpha: 1,
            y: y - 20,
            duration: 300,
            ease: 'Back.easeOut',
        });

        this.scene.time.delayedCall(duration, () => {
            if (this.trollText) {
                this.scene.tweens.add({
                    targets: this.trollText,
                    alpha: 0,
                    duration: 300,
                    onComplete: () => { this.trollText?.destroy(); this.trollText = null; },
                });
            }
        });
    }
}
