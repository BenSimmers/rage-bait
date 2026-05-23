import Phaser from 'phaser';
import { JUMP_VELOCITY, PLAYER_SPEED } from '../constants';

export class PlayerController {
  private player: Phaser.Physics.Arcade.Image;
  private cursors: Phaser.Types.Input.Keyboard.CursorKeys;
  private jumpKey: Phaser.Input.Keyboard.Key;
  private getControlsReversed: () => boolean;

  constructor(
    player: Phaser.Physics.Arcade.Image,
    cursors: Phaser.Types.Input.Keyboard.CursorKeys,
    jumpKey: Phaser.Input.Keyboard.Key,
    getControlsReversed: () => boolean,
  ) {
    this.player              = player;
    this.cursors             = cursors;
    this.jumpKey             = jumpKey;
    this.getControlsReversed = getControlsReversed;
  }

  update() {
    const body     = this.player.body as Phaser.Physics.Arcade.Body;
    const reversed = this.getControlsReversed();
    const left     = reversed ? this.cursors.right.isDown : this.cursors.left.isDown;
    const right    = reversed ? this.cursors.left.isDown  : this.cursors.right.isDown;

    if (left) {
      body.setVelocityX(-PLAYER_SPEED);
      this.player.setFlipX(true);
    } else if (right) {
      body.setVelocityX(PLAYER_SPEED);
      this.player.setFlipX(false);
    } else {
      body.setVelocityX(0);
    }

    const onGround   = body.blocked.down;
    const jumpPressed =
      Phaser.Input.Keyboard.JustDown(this.cursors.up) ||
      Phaser.Input.Keyboard.JustDown(this.jumpKey);

    if (jumpPressed && onGround) {
      body.setVelocityY(JUMP_VELOCITY);
    }
  }
}
