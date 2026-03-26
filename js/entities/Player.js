class Player {
  constructor(scene) {
    this.worldX = 0;
    this.worldY = 0;
    this.hp = CONSTANTS.PLAYER_BASE_HP;
    this.maxHp = CONSTANTS.PLAYER_BASE_HP;
    this.alive = true;
    this.lastAttackTime = 0;

    const pos = IsometricUtils.worldToScreen(0, 0);
    this.sprite = scene.add.rectangle(pos.x, pos.y, 14, 22, 0x4477ff);
    this.sprite.setDepth(0);

    this.cursors = scene.input.keyboard.createCursorKeys();
    this.wasd = scene.input.keyboard.addKeys({
      up: Phaser.Input.Keyboard.KeyCodes.W,
      down: Phaser.Input.Keyboard.KeyCodes.S,
      left: Phaser.Input.Keyboard.KeyCodes.A,
      right: Phaser.Input.Keyboard.KeyCodes.D,
    });
  }

  update(delta) {
    if (!this.alive) return;

    const speed = CONSTANTS.PLAYER_BASE_SPEED * delta / 1000;
    // Isometric WASD: each key maps to a diagonal world direction so the
    // on-screen movement is axis-aligned (up = north, left = west, etc.)
    let moveX = 0;
    let moveY = 0;

    if (this.cursors.up.isDown || this.wasd.up.isDown)    { moveX -= 1; moveY -= 1; }
    if (this.cursors.down.isDown || this.wasd.down.isDown) { moveX += 1; moveY += 1; }
    if (this.cursors.left.isDown || this.wasd.left.isDown) { moveX -= 1; moveY += 1; }
    if (this.cursors.right.isDown || this.wasd.right.isDown) { moveX += 1; moveY -= 1; }

    if (moveX !== 0 || moveY !== 0) {
      const len = Math.sqrt(moveX * moveX + moveY * moveY);
      this.worldX = Phaser.Math.Clamp(
        this.worldX + (moveX / len) * speed,
        -CONSTANTS.WORLD_BOUNDS,
        CONSTANTS.WORLD_BOUNDS
      );
      this.worldY = Phaser.Math.Clamp(
        this.worldY + (moveY / len) * speed,
        -CONSTANTS.WORLD_BOUNDS,
        CONSTANTS.WORLD_BOUNDS
      );
    }

    const pos = IsometricUtils.worldToScreen(this.worldX, this.worldY);
    this.sprite.setPosition(pos.x, pos.y);
    this.sprite.setDepth(this.worldY);
  }

  // Attacks nearest live enemy within range. Returns true if an enemy was killed.
  tryAttack(enemies, currentTime) {
    if (currentTime - this.lastAttackTime < CONSTANTS.ATTACK_COOLDOWN) return false;

    let nearest = null;
    let nearestDist = CONSTANTS.ATTACK_RANGE;

    for (const enemy of enemies) {
      if (!enemy.alive) continue;
      const dist = enemy.worldDistanceTo(this.worldX, this.worldY);
      if (dist < nearestDist) {
        nearestDist = dist;
        nearest = enemy;
      }
    }

    if (nearest) {
      this.lastAttackTime = currentTime;
      return nearest.takeDamage(CONSTANTS.ATTACK_DAMAGE * CONSTANTS.PLAYER_BASE_DAMAGE);
    }
    return false;
  }

  takeDamage(amount) {
    this.hp = Math.max(0, this.hp - amount);
    if (this.hp <= 0) {
      this.alive = false;
      this.sprite.setFillStyle(0x888888);
    }
  }
}
