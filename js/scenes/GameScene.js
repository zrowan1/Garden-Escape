class GameScene extends Phaser.Scene {
  constructor() {
    super({ key: 'GameScene' });
  }

  create() {
    this.isGameOver = false;
    this.enemies = [];

    this._drawBackground();
    this._drawIsoGrid();

    this.player = new Player(this);

    for (let i = 0; i < CONSTANTS.ENEMY_COUNT; i++) {
      let wx, wy;
      do {
        wx = Phaser.Math.Between(-CONSTANTS.WORLD_BOUNDS, CONSTANTS.WORLD_BOUNDS);
        wy = Phaser.Math.Between(-CONSTANTS.WORLD_BOUNDS, CONSTANTS.WORLD_BOUNDS);
      } while (Math.sqrt(wx * wx + wy * wy) < CONSTANTS.ENEMY_SPAWN_MIN_DIST);
      this.enemies.push(new Enemy(this, wx, wy));
    }

    // HUD — fixed to screen (depth 1000 keeps it above everything)
    this.hpText = this.add.text(16, 16, '', {
      fontSize: '20px', color: '#ffffff', fontFamily: 'Arial',
    }).setDepth(1000);

    this.enemyCountText = this.add.text(CONSTANTS.CANVAS_WIDTH - 16, 16, '', {
      fontSize: '20px', color: '#ffffff', fontFamily: 'Arial',
    }).setOrigin(1, 0).setDepth(1000);

    this.add.text(CONSTANTS.CANVAS_WIDTH / 2, 16, 'Click to attack!', {
      fontSize: '14px', color: '#aaaaaa', fontFamily: 'Arial',
    }).setOrigin(0.5, 0).setDepth(1000);

    this.input.on('pointerdown', () => {
      if (this.isGameOver) return;
      this.player.tryAttack(this.enemies, this.time.now);
      // Prune dead enemies each click so the alive count stays accurate
      this.enemies = this.enemies.filter(e => e.alive);
    });
  }

  update(time, delta) {
    if (this.isGameOver) return;

    this.player.update(delta);

    let damageThisFrame = 0;
    for (const enemy of this.enemies) {
      damageThisFrame += enemy.update(delta, this.player.worldX, this.player.worldY, time);
    }

    if (damageThisFrame > 0) {
      this.player.takeDamage(damageThisFrame);
    }

    const aliveCount = this.enemies.filter(e => e.alive).length;

    this.hpText.setText(`HP: ${this.player.hp} / ${this.player.maxHp}`);
    this.enemyCountText.setText(`Enemies: ${aliveCount}`);

    if (!this.player.alive) {
      this._endGame(false);
    } else if (aliveCount === 0) {
      this._endGame(true);
    }
  }

  _endGame(won) {
    if (this.isGameOver) return;
    this.isGameOver = true;

    // Dim overlay
    this.add.rectangle(
      CONSTANTS.CANVAS_WIDTH / 2, CONSTANTS.CANVAS_HEIGHT / 2,
      CONSTANTS.CANVAS_WIDTH, CONSTANTS.CANVAS_HEIGHT,
      0x000000, 0.55
    ).setDepth(1500);

    const label = won ? 'YOU WIN!' : 'GAME OVER';
    const color = won ? '#55ff99' : '#ff4444';

    this.add.text(CONSTANTS.CANVAS_WIDTH / 2, CONSTANTS.CANVAS_HEIGHT / 2 - 30, label, {
      fontSize: '60px', color, fontFamily: 'Arial', fontStyle: 'bold',
    }).setOrigin(0.5).setDepth(2000);

    this.add.text(CONSTANTS.CANVAS_WIDTH / 2, CONSTANTS.CANVAS_HEIGHT / 2 + 50, 'Returning to menu…', {
      fontSize: '22px', color: '#dddddd', fontFamily: 'Arial',
    }).setOrigin(0.5).setDepth(2000);

    this.time.delayedCall(2500, () => {
      this.scene.start('MenuScene');
    });
  }

  _drawBackground() {
    this.add.rectangle(
      CONSTANTS.CANVAS_WIDTH / 2, CONSTANTS.CANVAS_HEIGHT / 2,
      CONSTANTS.CANVAS_WIDTH, CONSTANTS.CANVAS_HEIGHT,
      0x2d5a1b
    ).setDepth(-1000);
  }

  _drawIsoGrid() {
    const graphics = this.add.graphics();
    graphics.lineStyle(1, 0x3a7a22, 0.45);

    const tileStep = 40; // world units per tile edge
    const half = tileStep / 2;
    const range = Math.ceil(CONSTANTS.WORLD_BOUNDS / tileStep) + 1;

    for (let gx = -range; gx <= range; gx++) {
      for (let gy = -range; gy <= range; gy++) {
        const cx = gx * tileStep;
        const cy = gy * tileStep;

        // Four corners of the isometric tile diamond
        const north = IsometricUtils.worldToScreen(cx,        cy - half);
        const east  = IsometricUtils.worldToScreen(cx + half, cy);
        const south = IsometricUtils.worldToScreen(cx,        cy + half);
        const west  = IsometricUtils.worldToScreen(cx - half, cy);

        graphics.beginPath();
        graphics.moveTo(north.x, north.y);
        graphics.lineTo(east.x,  east.y);
        graphics.lineTo(south.x, south.y);
        graphics.lineTo(west.x,  west.y);
        graphics.closePath();
        graphics.strokePath();
      }
    }

    graphics.setDepth(-500);
  }
}
