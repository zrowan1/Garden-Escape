class Enemy {
  constructor(scene, worldX, worldY) {
    this.worldX = worldX;
    this.worldY = worldY;
    this.hp = CONSTANTS.ENEMY_HP;
    this.alive = true;
    this.lastDamageTime = 0;

    const pos = IsometricUtils.worldToScreen(worldX, worldY);
    // Diamond shape: square rotated 45 degrees
    this.sprite = scene.add.rectangle(pos.x, pos.y, 16, 16, 0xff3333);
    this.sprite.setRotation(Math.PI / 4);
    this.sprite.setDepth(worldY);
  }

  update(delta, playerWorldX, playerWorldY, currentTime) {
    if (!this.alive) return 0;

    const dx = playerWorldX - this.worldX;
    const dy = playerWorldY - this.worldY;
    const dist = Math.sqrt(dx * dx + dy * dy);

    if (dist < CONSTANTS.ENEMY_CHASE_RANGE && dist > 1) {
      const moveAmount = CONSTANTS.ENEMY_SPEED * delta / 1000;
      this.worldX += (dx / dist) * moveAmount;
      this.worldY += (dy / dist) * moveAmount;
    }

    const pos = IsometricUtils.worldToScreen(this.worldX, this.worldY);
    this.sprite.setPosition(pos.x, pos.y);
    this.sprite.setDepth(this.worldY);

    // Return damage dealt if touching player
    if (dist < CONSTANTS.ENEMY_COLLISION_RADIUS) {
      if (currentTime - this.lastDamageTime >= CONSTANTS.ENEMY_DAMAGE_INTERVAL) {
        this.lastDamageTime = currentTime;
        return CONSTANTS.ENEMY_DAMAGE;
      }
    }
    return 0;
  }

  // Returns true if the enemy died.
  takeDamage(amount) {
    this.hp -= amount;
    this.sprite.setFillStyle(0xff8888); // flash lighter on hit
    if (this.hp <= 0) {
      this.alive = false;
      this.sprite.destroy();
      return true;
    }
    return false;
  }

  worldDistanceTo(wx, wy) {
    const dx = wx - this.worldX;
    const dy = wy - this.worldY;
    return Math.sqrt(dx * dx + dy * dy);
  }
}
