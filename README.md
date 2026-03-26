# Garden Escape

A 2D isometric roguelite where you play as a garden gnome fighting through suburban garden zones to rescue fellow gnomes from a boss enemy.

**Target play time:** 5–10 minutes per run | **Full completion:** ~2–3 hours

---

## Gameplay

Each run follows this structure:

1. Select a character on the main menu
2. Fight through **4 randomly selected garden zones** (levels 1–4)
3. Survive to the **boss arena** on level 5
4. **Victory** → rescue a gnome, earn bonus currency, return to the upgrade screen
5. **Death** → lose the run but keep all currency earned

Currency earned from kills and levels persists between runs and funds permanent upgrades.

---

## Controls

| Action | Input |
|--------|-------|
| Move | WASD / Arrow keys |
| Attack | Mouse click or attack key |
| Dodge | Dodge key (costs stamina) |

---

## Features

- **Procedural zones** — 10 zone types (Vegetable Garden, BBQ Area, Dog House, Garden Shed, Bird Bath, and more) randomly selected each run
- **5 enemy types** — Ants, Slugs, Bees, Caterpillars, Beetles, each with unique behavior
- **Weapon system** — find weapons as enemy drops or from loot chests; swap freely; duplicates upgrade your current weapon
- **3-phase boss** — attack patterns that escalate at 50% and 25% HP
- **Permanent upgrades** — HP, Damage, Speed, Armor, Stamina, Mana per character
- **Multiple characters** — unlock up to 5 characters with earned currency
- **LocalStorage save** — upgrades and currency persist across browser sessions

---

## Difficulty Scaling

| Level | Enemies | Enemy Strength | Currency Multiplier |
|-------|---------|----------------|-------------------|
| 1     | 3–5     | 50%            | 1.0×              |
| 2     | 4–6     | 60%            | 1.2×              |
| 3     | 5–7     | 70%            | 1.4×              |
| 4     | 6–9     | 80%            | 1.6×              |
| 5     | 8–12    | 100%           | 1.8×              |

---

## Running the Game

No build tools or package manager required. Open `index.html` directly in a browser:

```
open index.html
```

Or serve it with any static file server:

```bash
npx serve .
# or
python3 -m http.server
```

Phaser 3 is loaded from CDN — an internet connection is required on first load.

---

## Project Structure

```
garden-escape/
├── index.html
├── css/style.css
├── js/
│   ├── main.js                   # Phaser config, scene registration
│   ├── scenes/
│   │   ├── MenuScene.js          # Main menu, character select
│   │   ├── UpgradeScene.js       # Upgrade shop
│   │   ├── GameScene.js          # Main gameplay loop
│   │   ├── BossScene.js          # Boss encounter
│   │   └── VictoryScene.js       # Victory screen
│   ├── entities/
│   │   ├── Player.js
│   │   ├── Enemy.js
│   │   ├── EnemyTypes.js
│   │   ├── Weapon.js
│   │   └── Obstacle.js
│   ├── managers/
│   │   ├── LevelManager.js       # Zone selection, obstacle/enemy placement
│   │   ├── GameStateManager.js   # Transient run state
│   │   ├── PersistenceManager.js # LocalStorage save/load
│   │   ├── CurrencyManager.js    # Currency math
│   │   └── UIManager.js          # HUD, floating damage numbers
│   └── utils/
│       ├── Constants.js          # All balance values
│       ├── IsometricUtils.js     # World ↔ screen coordinate conversion
│       └── Random.js             # Seeded RNG
└── assets/
    ├── sprites/
    ├── tiles/
    └── sfx/
```

---

## Tech Stack

- **[Phaser 3](https://phaser.io/)** — game framework (Canvas rendering)
- **JavaScript ES6+** — no TypeScript, no bundler
- **HTML5 Canvas** via Phaser
- **LocalStorage** for persistence

---

## Development Phases

- **Phase 1 (MVP)** — Core loop playable with placeholder graphics *(in progress)*
- **Phase 2 (Polish)** — Sprite art, particles, sound effects, more weapons/enemies
- **Phase 3 (Expansion)** — More characters, boss variety, 15+ zones, prestige system
