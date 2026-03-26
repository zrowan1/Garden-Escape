# GARDEN ESCAPE - Game Design & Technical Architecture

## 1. GAME OVERVIEW

**Title:** Garden Escape  
**Genre:** 2D Isometric Roguelite  
**Core Concept:** Play as a garden gnome attempting daring escapes through suburban gardens to rescue fellow gnomes from a boss enemy.  
**Target Play Time:** 5-10 minutes per run  
**Art Style:** Sunny, cozy suburban garden vibe with whimsical gnome charm

---

## 2. CORE GAMEPLAY LOOP

### Run Structure (One Complete Playthrough)

1. **Start Screen** → Select character
2. **Level 1-4** → Progress through randomly generated garden zones
3. **Boss Arena** → Defeat the boss
4. **Victory** → Rescue a gnome, earn currency, return to upgrade screen
5. **Death** → Lose current run, return to menu with earned currency

### Death vs Victory
- **Death:** Run ends, you keep currency earned (kills + distance)
- **Victory:** Beat boss → save gnome → earn bonus currency → unlock next character

---

## 3. GAME ENTITIES

### PLAYER (Tuinkabouter/Garden Gnome)

**Base Stats:**
- `HP` - Health points (upgraded permanently)
- `Damage` - Weapon damage multiplier (upgraded)
- `Speed` - Movement speed (upgraded)
- `Armor` - Damage reduction % (upgraded)
- `Stamina` - Resource for dodging (regenerates over time)
- `Mana` - Resource for spells (regenerates slowly)

**Mechanics:**
- Carries ONE weapon at a time (can swap during run if new weapon found)
- Smooth movement (not grid-based)
- Can dodge (costs stamina, creates invulnerability frames)
- Can cast spells (costs mana, varies by spell)
- Weapon can be upgraded if duplicate found (slight stat boost)

**Starting Stats (Character 1 - Base Gnome):**
- HP: 30
- Damage: 1.0x
- Speed: 100 (pixels/sec)
- Armor: 0%
- Max Stamina: 100
- Max Mana: 50

---

### ENEMIES (Insects/Bugs)

**Types (Examples - can vary):**
- **Ants** - Fast, weak, swarm behavior
- **Slugs** - Slow, medium HP, leaves slow trail
- **Bees** - Flying, medium speed, shoot projectiles
- **Caterpillars** - Slow, high HP, poison damage over time
- **Beetles** - Medium speed, medium HP, basic attacks

**Spawning Rules:**
- Random spawn throughout level (avoid player start position)
- Max enemies per level increases with difficulty (Level 1: 3-5, Level 5: 8-12)
- Spawn rate/interval tied to level progression
- Fairness: never spawn directly on player

**Enemy Behavior:**
- Chase player when in range (varies by enemy type)
- Deal damage on collision/attack
- Drop loot on death: currency or weapon (% chance)

**Difficulty Scaling:**
- Level 1: Weak enemies, slow
- Level 5: Stronger enemies, faster, more health

---

### WEAPONS (Garden Gnome Tools)

**Available Weapons (Creative examples):**
- **Hammer** - High damage, slow speed, medium range
- **Shovel** - Medium damage, medium speed, medium range
- **Hoe/Rake** - Low damage, fast speed, short range
- **Watering Can** - Medium damage, slow, can spray multiple enemies
- **Pitchfork** - Medium damage, medium speed, longer reach
- **Tiny Sword** - Medium damage, fast, short range
- **Wrench** - High damage, slow, can disable obstacles temporarily
- (Add more as desired)

**Weapon Stats:**
- `Damage` - Damage per hit
- `Speed` - Attack cooldown (lower = faster)
- `Range` - Hit detection distance

**Weapon Mechanics:**
- Found as drops from enemies OR in loot chests
- Can swap weapons freely (choose to keep old or take new)
- If you find duplicate weapon, upgrade your current one (+5% stats)
- Weapons do NOT carry between runs

**Weapon Distribution:**
- Common weapons: High spawn rate
- Rare weapons: Low spawn rate
- Boss always has a guaranteed unique weapon drop

---

### WORLD OBSTACLES (Dangerous/Safe Objects)

**Safe Obstacles (Block movement, no damage):**
- Picnic basket
- Garden chair
- Flower pots
- Garden gnome statue

**Dangerous Obstacles (Block movement, deal damage):**
- Lawn mower (high damage, can be "shut off" by player)
- Sprinkler (slow damage over time)
- Wheelbarrow (medium damage)
- Dog house (dog defends territory - acts like weak enemy)

**Obstacle Mechanics:**
- Block player and enemy movement
- Some can be temporarily disabled (e.g., lawn mower → use wrench)
- Dangerous ones deal damage on contact or spawn hazards
- Cannot be destroyed; must be navigated around

---

## 4. LEVEL DESIGN

### Level Progression

**Total Levels:** 5 levels + 1 boss arena

**Level Zones (Random Selection Each Run):**
- Vegetable Garden (moestuin)
- Barbecue Area
- Dog House Area
- Garden Shed (tuinhuis)
- Bird Bath
- Flower Beds
- Patio/Deck
- Compost Heap
- Pool Area
- Tool Shed

**Zone Size:**
- Normal zones: Large enough for 5-10 minute gameplay
- Bonus zones: Rare small zones with concentrated loot (10% chance per level)

### Difficulty Scaling

| Level | Enemy Count | Enemy Strength | Loot Abundance | Currency Multiplier |
|-------|------------|-----------------|----------------|-------------------|
| 1     | 3-5        | Weak (50%)     | High           | 1.0x             |
| 2     | 4-6        | Weak-Med (60%) | Medium         | 1.2x             |
| 3     | 5-7        | Medium (70%)   | Medium         | 1.4x             |
| 4     | 6-9        | Med-Strong (80%)| Low            | 1.6x             |
| 5     | 8-12       | Strong (100%)  | Low            | 1.8x             |

### Currency Calculation Per Run

**Formula:** `Base Currency = (Enemies Killed × 10) + (Level Reached × 50) × Difficulty Multiplier`

**Expected Earnings:**
- Level 1 death: 50-100 currency
- Level 3 death: 150-200 currency
- Level 5 death: 250-350 currency
- Boss victory: 500-600 currency (base + boss bonus + completion bonus)

---

## 5. BOSS DESIGN

### Boss Encounter

**Boss Type:** Single boss (initially), learns patterns as game expands

**Boss Stats:**
- HP: 150-200 (scales with meta progression)
- Damage: High (10-15 per hit)
- Speed: Medium-fast

**Attack Pattern (Learnable):**
- Phase 1: Basic melee attacks, predictable timing
- Phase 2 (50% HP): Adds area-of-effect attack (telegraphed by animation)
- Phase 3 (25% HP): Increased attack speed, but longer tell-time

**Boss Mechanics:**
- Large arena (no obstacles)
- Clearly telegraphed attacks (player can learn pattern and dodge)
- Environmental hazard during fight (e.g., fire, poison areas that appear predictably)

**Boss Loot:**
- Guaranteed unique weapon drop
- 300 bonus currency on victory
- 200 base currency for boss fight itself

---

## 6. RUN COMPLETION & PROGRESSION

### Victory Sequence
1. Boss defeated
2. **Cutscene/Animation:** Rescued gnome appears, celebration animation
3. Earn total currency (boss fight + bonus)
4. Return to main menu
5. Currency added to player account
6. NEXT RUN: Can select same or different character

### Permanent Progression Between Runs

**Available Upgrades:**

### Stat Upgrades (Scale Per Character)

Each stat can be upgraded multiple times. Cost increases with each upgrade level.

**Scaling Formula:** `Cost = Base Cost × (1.2 ^ Level)`

**HP Upgrades:**
- Level 1: +5 HP, Cost: 50
- Level 2: +5 HP, Cost: 60
- Level 3: +5 HP, Cost: 72
- ... continues until max

**Damage Upgrades:**
- Level 1: +0.1x multiplier, Cost: 50
- Level 2: +0.1x multiplier, Cost: 60
- ... continues

**Speed Upgrades:**
- Level 1: +10 pixels/sec, Cost: 50
- Level 2: +10 pixels/sec, Cost: 60
- ... continues

**Armor Upgrades:**
- Level 1: +5% damage reduction, Cost: 50
- Level 2: +5% damage reduction, Cost: 60
- ... continues

**Stamina/Mana Upgrades:**
- Level 1: +20 stamina, Cost: 40
- Level 2: +20 stamina, Cost: 48
- ... continues

**Unlock Curve:**
- Base Gnome: Free (starts with this)
- Character 2: 500 currency
- Character 3: 750 currency
- Character 4: 1000 currency
- Character 5: 1500 currency

**Progression Goal:** All content (all upgrades + all characters) unlockable in 2-3 hours of play

---

## 7. TECHNICAL ARCHITECTURE

### Tech Stack
- **Framework:** Phaser 3 (game framework)
- **Language:** JavaScript (ES6+)
- **Rendering:** Canvas (via Phaser)
- **Persistence:** LocalStorage (browser-based save)
- **Build:** HTML5 / Vanilla setup (no build tools needed for phase 1)

### File Structure

```
garden-escape/
├── index.html                 # Entry point, loads Phaser + scripts
├── css/
│   └── style.css             # UI styling (menu, HUD)
├── js/
│   ├── main.js               # Phaser config, game initialization
│   ├── scenes/
│   │   ├── MenuScene.js       # Main menu, character select
│   │   ├── UpgradeScene.js    # Shop/upgrades between runs
│   │   ├── GameScene.js       # Main gameplay loop
│   │   ├── BossScene.js       # Boss encounter
│   │   └── VictoryScene.js    # Victory cutscene
│   ├── entities/
│   │   ├── Player.js          # Player character
│   │   ├── Enemy.js           # Enemy base class
│   │   ├── EnemyTypes.js      # Specific enemy types
│   │   ├── Weapon.js          # Weapon logic
│   │   └── Obstacle.js        # World obstacles
│   ├── managers/
│   │   ├── LevelManager.js    # Level generation, zone selection
│   │   ├── GameStateManager.js# Current run state (enemies, items, level)
│   │   ├── PersistenceManager.js # Save/load to LocalStorage
│   │   ├── CurrencyManager.js # Currency earned, calculations
│   │   └── UIManager.js       # HUD, damage numbers, feedback
│   ├── utils/
│   │   ├── IsometricUtils.js  # Isometric math (screen↔world coords)
│   │   ├── Constants.js       # Game constants, balance values
│   │   └── Random.js          # Seeded RNG for level generation
│   └── assets.js              # Sprite references, tile data
└── assets/
    ├── sprites/              # Character, enemy, weapon sprites
    ├── tiles/                # Isometric tile graphics
    └── sfx/                  # Sound effects (optional phase 2)
```

### State Management

**Persistent State (Saved to LocalStorage):**
```json
{
  "playerProfile": {
    "totalCurrency": 5000,
    "characters": [
      {
        "id": "gnome_base",
        "name": "Base Gnome",
        "unlocked": true,
        "stats": {
          "hp_level": 3,
          "damage_level": 2,
          "speed_level": 1,
          "armor_level": 0,
          "stamina_level": 2,
          "mana_level": 1
        }
      },
      {
        "id": "gnome_warrior",
        "name": "Warrior Gnome",
        "unlocked": false,
        "cost": 500
      }
    ]
  }
}
```

**Transient State (Current Run - in memory only):**
```json
{
  "currentRun": {
    "selectedCharacter": "gnome_base",
    "level": 3,
    "playerHP": 25,
    "playerStamina": 80,
    "playerMana": 30,
    "currentWeapon": { "id": "hammer", "level": 1 },
    "enemies": [ /* array of enemy objects */ ],
    "obstacles": [ /* array of obstacle objects */ ],
    "items": [ /* array of items/weapons on ground */ ],
    "currencyThisRun": 250
  }
}
```

### Core Systems

#### 1. Isometric Rendering
- Use Phaser's built-in isometric plugin OR implement custom isometric math
- Convert world coordinates → screen coordinates for rendering
- Z-ordering based on Y position (proper depth sorting)

#### 2. Physics & Movement
- Player smooth movement (WASD or Arrow keys)
- Collision detection (player ↔ obstacles, player ↔ enemies)
- Enemy pathfinding (simple: move toward player if in range)

#### 3. Combat System
- Weapon attack on mouse click or key press
- Damage calculation: `damage = weapon_damage × player_damage_multiplier`
- Armor reduction: `final_damage = damage × (1 - armor_percent)`
- Enemy knockback/hit feedback
- Weapon cooldown between attacks

#### 4. Stamina/Mana System
- Stamina: Regenerates over time (player can dodge = invulnerable frames + stamina cost)
- Mana: Regenerates slowly, used for spells
- Visual feedback (bars on HUD)

#### 5. Level Generation
- Select 4 random zones from pool
- Spawn obstacles, enemies, loot chests in each zone
- Connect zones with pathways
- Final zone leads to boss arena
- Ensure no unreachable areas

#### 6. Persistence
- Save player profile to LocalStorage after every upgrade purchase
- Save run state during gameplay (optional: for suspend/resume)
- Load on game start

#### 7. UI System
- Menu navigation (select character, upgrades)
- In-game HUD (health, stamina, mana, weapon, currency, level)
- Damage indicators (floating numbers on hit)
- Upgrade screen (show costs, current levels, purchase buttons)

---

## 8. PHASE BREAKDOWN

### Phase 1 (MVP - Foundation)
**Goal:** Playable core loop: move, fight enemies, survive to boss, earn currency

**Must Have:**
- ✓ Player movement (smooth, isometric)
- ✓ Basic enemy spawning & AI (chase behavior)
- ✓ Combat system (basic attacks, damage, death)
- ✓ Weapon pickup & swap
- ✓ Level progression (5 levels)
- ✓ Boss encounter
- ✓ Currency calculation
- ✓ Main menu, character select, upgrade screen UI
- ✓ LocalStorage save/load
- ✓ Simple placeholder graphics (shapes, rectangles)

**Nice to Have:**
- Simple sound effects
- Knockback/hit feedback
- Stamina/dodge (basic version)

### Phase 2 (Polish & Depth)
**Goal:** Make it feel like a real game with feedback and art

**Add:**
- Sprite art (characters, enemies, weapons, tiles)
- Particle effects (hits, explosions, loot drops)
- Sound design (footsteps, attacks, UI sounds)
- More enemy types (6-8 total)
- More weapons (15+ total)
- Spell system (basic spells costing mana)
- Difficulty tweaks based on playtesting
- Obstacle interactions (disable lawn mower, etc.)

### Phase 3 (Expansion)
**Goal:** Expand game content & replayability

**Add:**
- 5-8 total characters with unique abilities
- Boss variety (3-5 boss types, 1 random each run)
- More zones (15+ total)
- Perks/passive upgrades (get X% more loot, etc.)
- Prestige system (reset for bonuses)
- Leaderboards (LocalStorage-based)
- Seasonal challenges

---

## 9. BALANCE TARGETS

### Economic Balance
- **Early game:** Unlock first character in ~5-10 runs (50-100 currency/run)
- **Mid game:** Unlock second character in ~15-20 more runs
- **End game:** All characters + all upgrades achievable in ~2-3 hours

### Difficulty Balance
- **Easy:** If you play well, Level 5 should be challenging but beatable
- **Hard:** If you play poorly, you should die by Level 3-4
- **Scaling:** Boss should feel like a skill check, not impossible

### Run Economics
- Bad run (die Level 1): 50 currency
- Average run (reach Level 4): 200-250 currency
- Good run (beat boss): 500-600 currency
- Very good run (beat boss with high kills): 600-700 currency

---

## 10. KNOWN UNKNOWNS / TBD

- [ ] Exact boss attack patterns (design during implementation)
- [ ] Exact isometric tile size & zoom level
- [ ] Exact spawn rates per level (tune based on playtesting)
- [ ] Exact loot drop rates (common vs rare weapons)
- [ ] Spell system details (which spells, costs, effects)
- [ ] Audio design (do we want music?)
- [ ] Mobile support (touch controls?)

---

## 11. SUCCESS CRITERIA

**Phase 1 is successful if:**
1. Player can move, fight, and reach boss in < 10 minutes
2. Currency system works and saves between runs
3. Upgrades tangibly make you stronger
4. Game is repeatable (want to play again)
5. No major bugs blocking gameplay

**Phase 2 is successful if:**
1. Game looks visually coherent (sprites + particles)
2. Feedback is satisfying (sounds, hit effects, numbers)
3. It "feels" like a game, not a prototype

---

## 12. DESIGN DOCUMENT VERSION

**Version:** 1.0  
**Date:** 2026-03-26  
**Status:** Complete, ready for implementation  
**Next Step:** Create Phase 1 code scaffold based on this architecture
