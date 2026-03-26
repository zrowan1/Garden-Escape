# CLAUDE.md — Garden Escape Development Guide

This file tells Claude how to build and maintain this project. Always consult GARDEN_ESCAPE.md for authoritative design decisions.

---

## Project Summary

2D isometric roguelite in Phaser 3 + vanilla JavaScript. A garden gnome fights insects through procedurally-selected garden zones, earns currency, and upgrades permanently between runs. Target: 5–10 min per run, 2–3 hrs to complete all content.

---

## Tech Stack

- **Phaser 3** (CDN or local) — game framework
- **JavaScript ES6+** — no TypeScript, no build tools in Phase 1
- **HTML5 Canvas** via Phaser
- **LocalStorage** for persistence
- No bundler, no npm required for Phase 1

---

## File Structure

Follow this layout exactly. Do not invent new top-level directories.

```
garden-escape/
├── index.html
├── css/style.css
├── js/
│   ├── main.js
│   ├── scenes/
│   │   ├── MenuScene.js
│   │   ├── UpgradeScene.js
│   │   ├── GameScene.js
│   │   ├── BossScene.js
│   │   └── VictoryScene.js
│   ├── entities/
│   │   ├── Player.js
│   │   ├── Enemy.js
│   │   ├── EnemyTypes.js
│   │   ├── Weapon.js
│   │   └── Obstacle.js
│   ├── managers/
│   │   ├── LevelManager.js
│   │   ├── GameStateManager.js
│   │   ├── PersistenceManager.js
│   │   ├── CurrencyManager.js
│   │   └── UIManager.js
│   ├── utils/
│   │   ├── IsometricUtils.js
│   │   ├── Constants.js
│   │   └── Random.js
│   └── assets.js
└── assets/
    ├── sprites/
    ├── tiles/
    └── sfx/
```

---

## Implementation Phases

### Phase 1 — MVP (build this first)

Complete each item before moving on. Do not start Phase 2 work until Phase 1 is fully playable.

- [ ] `index.html` — loads Phaser and all scripts in dependency order
- [ ] `js/main.js` — Phaser config, registers all scenes, boots into MenuScene
- [ ] `js/utils/Constants.js` — all balance values (see Balance section below)
- [ ] `js/utils/Random.js` — seeded RNG (mulberry32 or similar)
- [ ] `js/utils/IsometricUtils.js` — `worldToScreen(x, y)` and `screenToWorld(sx, sy)`
- [ ] `js/managers/PersistenceManager.js` — save/load player profile from LocalStorage
- [ ] `js/managers/CurrencyManager.js` — currency math, run totals
- [ ] `js/managers/GameStateManager.js` — transient run state (in memory)
- [ ] `js/entities/Weapon.js` — weapon data, upgrade logic
- [ ] `js/entities/Enemy.js` — base enemy class with chase AI
- [ ] `js/entities/EnemyTypes.js` — Ant, Slug, Bee, Caterpillar, Beetle
- [ ] `js/entities/Obstacle.js` — safe and dangerous obstacles
- [ ] `js/entities/Player.js` — movement, dodge, combat, stat application
- [ ] `js/managers/LevelManager.js` — zone pool, random zone selection, obstacle/enemy/loot placement
- [ ] `js/managers/UIManager.js` — HUD bars, floating damage numbers
- [ ] `js/scenes/MenuScene.js` — main menu, character select
- [ ] `js/scenes/UpgradeScene.js` — upgrade shop UI, purchase logic
- [ ] `js/scenes/GameScene.js` — main gameplay, level loop
- [ ] `js/scenes/BossScene.js` — boss arena, 3-phase fight
- [ ] `js/scenes/VictoryScene.js` — celebration, currency tally, return to menu
- [ ] `css/style.css` — minimal UI chrome

Phase 1 uses colored rectangles/shapes as placeholders — no real sprites needed.

### Phase 2 — Polish (after Phase 1 is complete)

- Replace placeholder graphics with sprites
- Particle effects (hits, loot drops)
- Sound effects and music
- More enemy types (target 6–8 total)
- More weapons (target 15+)
- Basic spell system (mana-based)
- Obstacle interactions (disable lawn mower with wrench)
- Difficulty tuning from playtesting

### Phase 3 — Expansion (after Phase 2)

- 5+ playable characters with unique abilities
- 3–5 boss types (one random per run)
- 15+ zones
- Perks/passives, prestige system, leaderboards

---

## Key Constants (source of truth: `js/utils/Constants.js`)

All magic numbers must live in `Constants.js`. Reference them by name everywhere else.

```js
// Player base stats (Character 1)
PLAYER_BASE_HP: 30
PLAYER_BASE_DAMAGE: 1.0
PLAYER_BASE_SPEED: 100          // pixels/sec
PLAYER_BASE_ARMOR: 0            // percent
PLAYER_BASE_STAMINA: 100
PLAYER_BASE_MANA: 50

// Upgrade costs
UPGRADE_BASE_COST: 50
UPGRADE_COST_SCALING: 1.2       // multiplier per level

// Upgrade increments
UPGRADE_HP_PER_LEVEL: 5
UPGRADE_DAMAGE_PER_LEVEL: 0.1
UPGRADE_SPEED_PER_LEVEL: 10
UPGRADE_ARMOR_PER_LEVEL: 5      // percent
UPGRADE_STAMINA_PER_LEVEL: 20
UPGRADE_MANA_PER_LEVEL: 20

// Character unlock costs
CHARACTER_COSTS: [0, 500, 750, 1000, 1500]

// Currency formula
CURRENCY_PER_KILL: 10
CURRENCY_PER_LEVEL: 50
BOSS_CURRENCY_BONUS: 300
BOSS_BASE_CURRENCY: 200

// Difficulty scaling per level (index = level - 1)
LEVEL_ENEMY_MIN: [3, 4, 5, 6, 8]
LEVEL_ENEMY_MAX: [5, 6, 7, 9, 12]
LEVEL_ENEMY_STRENGTH: [0.5, 0.6, 0.7, 0.8, 1.0]
LEVEL_CURRENCY_MULTIPLIER: [1.0, 1.2, 1.4, 1.6, 1.8]

// Boss stats
BOSS_HP_BASE: 150
BOSS_HP_MAX: 200
BOSS_DAMAGE: 12                  // midpoint of 10-15
BOSS_PHASE2_THRESHOLD: 0.5      // 50% HP
BOSS_PHASE3_THRESHOLD: 0.25     // 25% HP
```

---

## Combat Formulas

Always use these exact formulas — do not vary them:

```
raw_damage    = weapon.damage × player.damageMultiplier
final_damage  = raw_damage × (1 - player.armorPercent / 100)
currency_run  = (kills × CURRENCY_PER_KILL + level × CURRENCY_PER_LEVEL) × difficultyMultiplier
upgrade_cost  = UPGRADE_BASE_COST × (UPGRADE_COST_SCALING ^ upgradeLevel)
```

---

## Coding Conventions

- **ES6 classes** for all entities and managers. Each file exports one class as default.
- **No global mutable state** outside of Phaser scene `this` and manager singletons. Pass references explicitly.
- **Phaser scene lifecycle**: use `preload()`, `create()`, `update()`. Do not put game logic in constructors.
- **Isometric rendering**: all world coordinates are tile-based; convert to screen with `IsometricUtils.worldToScreen()` before rendering. Z-order by Y position.
- **Enemy AI**: simple pursue-if-in-range approach for Phase 1. No navmesh needed yet.
- **No `var`** — use `const` and `let` only.
- **Descriptive names**: `enemyChaseRange` not `r`, `playerCurrentHP` not `hp`.
- **Comments only where logic is non-obvious** — don't comment self-evident code.

---

## State Shapes

### Persistent (LocalStorage key: `gardenEscapeSave`)

```json
{
  "playerProfile": {
    "totalCurrency": 0,
    "characters": [
      {
        "id": "gnome_base",
        "name": "Base Gnome",
        "unlocked": true,
        "stats": {
          "hp_level": 0,
          "damage_level": 0,
          "speed_level": 0,
          "armor_level": 0,
          "stamina_level": 0,
          "mana_level": 0
        }
      }
    ]
  }
}
```

### Transient (in-memory, `GameStateManager`)

```json
{
  "currentRun": {
    "selectedCharacter": "gnome_base",
    "level": 1,
    "playerHP": 30,
    "playerStamina": 100,
    "playerMana": 50,
    "currentWeapon": { "id": "shovel", "upgradeLevel": 0 },
    "currencyThisRun": 0
  }
}
```

Do not persist transient state in Phase 1. If the tab closes mid-run, the run is lost — that is acceptable.

---

## Scope Rules

- **Do not add features not in GARDEN_ESCAPE.md** without asking first.
- **Do not introduce a build tool or package manager** in Phase 1.
- **Do not add mobile/touch support** until Phase 3 (it is a known unknown).
- **Do not add a spell system** until Phase 2.
- **Weapons do not carry between runs** — never save weapon state to LocalStorage.
- **Obstacles cannot be destroyed** — only navigated around (disable ≠ destroy).
- **Boss arena has no obstacles** — keep it clean per the design doc.

---

## Testing Checklist (Phase 1 Done When...)

1. Player can move (WASD/arrows), dodge (costs stamina), and attack (mouse click or key).
2. Enemies spawn, chase the player, deal damage, and die.
3. Weapons drop from enemies and chests; player can swap weapons.
4. 5 levels generate with random zone selection; level 5 leads to boss.
5. Boss has 3 phases, drops a unique weapon, awards currency on death.
6. Currency saves to LocalStorage; upgrades persist across browser sessions.
7. Upgrades in the upgrade screen visibly affect in-run stats.
8. No console errors during a full run from menu → boss → victory/death → menu.
