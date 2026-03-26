const game = new Phaser.Game({
  type: Phaser.CANVAS,
  width: CONSTANTS.CANVAS_WIDTH,
  height: CONSTANTS.CANVAS_HEIGHT,
  backgroundColor: '#1a3a0a',
  scene: [MenuScene, GameScene],
  parent: 'game-container',
});
