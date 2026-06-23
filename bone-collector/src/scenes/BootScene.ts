import Phaser from 'phaser'

export class BootScene extends Phaser.Scene {
  constructor() {
    super({ key: 'BootScene' })
  }

  create(): void {
    const cx = this.scale.width / 2
    const cy = this.scale.height / 2

    this.add
      .text(cx, cy, 'Bone Collector', {
        fontSize: '32px',
        color: '#e8d5b0',
      })
      .setOrigin(0.5)

    this.time.delayedCall(800, () => this.scene.start('MapScene'))
  }
}
