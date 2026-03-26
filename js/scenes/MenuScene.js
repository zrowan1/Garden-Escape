class MenuScene extends Phaser.Scene {
  constructor() {
    super({ key: 'MenuScene' });
  }

  create() {
    const { width, height } = this.scale;

    this.add.rectangle(width / 2, height / 2, width, height, 0x1a3a0a);

    this.add.text(width / 2, height * 0.28, 'GARDEN ESCAPE', {
      fontSize: '52px',
      color: '#55ff99',
      fontFamily: 'Arial',
      fontStyle: 'bold',
    }).setOrigin(0.5);

    this.add.text(width / 2, height * 0.42, 'A garden gnome escapes the insect horde', {
      fontSize: '18px',
      color: '#aaffcc',
      fontFamily: 'Arial',
    }).setOrigin(0.5);

    this.add.text(width / 2, height * 0.55, 'WASD / Arrows  —  move', {
      fontSize: '16px',
      color: '#cccccc',
      fontFamily: 'Arial',
    }).setOrigin(0.5);

    this.add.text(width / 2, height * 0.62, 'Left Click  —  attack nearest enemy', {
      fontSize: '16px',
      color: '#cccccc',
      fontFamily: 'Arial',
    }).setOrigin(0.5);

    const clickText = this.add.text(width / 2, height * 0.76, 'Click to Play', {
      fontSize: '30px',
      color: '#ffffff',
      fontFamily: 'Arial',
      fontStyle: 'bold',
    }).setOrigin(0.5);

    this.tweens.add({
      targets: clickText,
      alpha: 0.2,
      duration: 700,
      yoyo: true,
      repeat: -1,
    });

    this.input.once('pointerdown', () => {
      this.scene.start('GameScene');
    });
  }
}
