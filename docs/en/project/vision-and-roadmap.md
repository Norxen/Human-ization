# Vision and roadmap

[Home](../../../README.en.md) · [Project index](README.md) · [Technical architecture](technical-architecture.md) · [Milestones](development-milestones.md) · [Spanish version](../../es/proyecto/vision-y-roadmap.md)

## Game vision

Human-ization is a single-player third-person 3D action roguelike. Each expedition crosses a sequence of procedurally generated natural environments. The player starts with armor and weapons, obtains equipment and upgrades through loot and reward choices, and decides how much risk to take before reaching the next checkpoint.

Combat has a fast pace and supports different builds by combining melee weapons, ranged weapons, abilities, armor, and effects. The first platform is Windows PC, with functional parity between keyboard/mouse and gamepad.

## Campaign structure

The campaign is divided into ages. Each age defines its setting, generation rules, enemies, resources, difficulty, rewards, and special events.

### First release: Stone Age

- Contains 50 levels.
- Normal levels last approximately 4 to 7 minutes.
- Levels 9, 19, 29, 39, and 49 use special procedurally generated rules.
- Levels 10, 20, 30, 40, and 50 unlock permanent checkpoints.
- Level 50 is the age finale and has its own generation recipe.
- The player cannot return to already completed levels within an expedition.
- When starting an expedition, the player may choose any unlocked checkpoint.

Initial special-level families:

1. Boss hunt.
2. Survival.
3. Elite challenge.
4. Objective anomaly.

The level 50 finale does not count as a fifth reusable family. It is a differentiated experience that closes the Stone Age.

### Later ages

The second planned age is the Iron Age mines. A plains biome family will be addressed later. Both reuse generator, objective, encounter, and progression contracts, but provide their own rules and content. They are outside the scope of the first release.

## Game loop

1. Prepare initial equipment and select an unlocked checkpoint in the hub.
2. Generate the next level from age, depth, seed, and special rules.
3. Explore the critical path and optional branches.
4. Complete combat, collection, or activation objectives.
5. Obtain loot, materials, and choices that modify the expedition build.
6. Activate the exit and move to the next level.
7. On reaching a checkpoint, unlock it, choose which materials to deposit, and decide whether to continue with the current setup or extract to the hub.
8. On death, return to the hub, apply retention rules for each resource, and restart from an unlocked checkpoint.

## Progression and saving

Progression has two layers:

- **Permanent progress:** checkpoints, deposited materials, recipes, hub facilities, unlocked content, and settings.
- **Expedition state:** current level, seed, health, build, temporary inventory, objectives, and changes made to the active level.

On death, the player keeps 3% of stackable materials and currency for each floor completed since the last checkpoint, up to the normal maximum of 27%. Voluntary abandon outside a checkpoint loses everything carried. Permanent materials can unlock recipes and content, craft initial equipment, and improve hub facilities.

Checkpoints unlock automatically, but the player decides which resources to deposit. The player can continue immediately with the current configuration or extract to the hub, depositing 100% of what is carried. A new expedition from that checkpoint uses a balanced initial package for its depth.

The player may use `Save and exit` from the pause menu. This action forces a return to the menu and creates a one-use suspension, consumed on resume. There is no save-and-continue. Unconfirmed progress is lost if the game closes unexpectedly.

Experience is retained at 100% when extracting from a checkpoint, 30% after death or abandon, and 0% after an unexpected close. Permanent growth combines automatic level stat increases with assignable specialization that can be changed using in-game currency.

## Stone Age content budget

| Category | Target amount |
| --- | ---: |
| Standard enemies | 6 |
| Elite variants | 2 |
| Bosses | 3 |
| Weapons | 6 |
| Abilities | 8 |
| Armor sets | 4 |
| Special level families | 4 |
| Age finales | 1 |

These numbers are production limits and acceptance criteria, not expandable minimum targets during first-release development.

## Capability roadmap

### 1. Unity and C# foundations

- Unity lifecycle, scenes, prefabs, ScriptableObjects, and assembly definitions.
- Separation between domain, presentation, configuration, and tools.
- Automated testing, structured logging, and version control.

### 2. Procedural generation

- Three-dimensional density fields, distance functions, noise, and marching cubes.
- Route graphs, connectivity, surface classification, and seed validation.
- Mesh, collider, navigation, and biome decoration generation.
- Profiling, Jobs/Burst, and memory reuse when measurements justify them.

### 3. Movement, camera, and input

- Kinematic motor, ground detection, slopes, steps, jump, and knockback.
- Orbital camera, collision, and contextual framing with Cinemachine.
- Input System, equivalent schemes, and control rebinding.

### 4. Combat and builds

- Health, damage, resistances, states, hitboxes, projectiles, and reactions.
- Melee and ranged weapons, abilities, armor, and modifiers.
- Animation, telegraphing, ability resources, and cancellation rules.

This block starts from the initial [Combat and controls](design/combat-and-controls.md) specification. Its values are prototype values and must be validated through playtesting before becoming final balance.

### 5. Objectives and level flow

- Composable combat, collection, and activation/defense conditions.
- Level lifecycle, HUD tracking, rewards, exit, and transition.
- Normal, special, and age-finale recipes.

### 6. Data, inventory, and persistence

- Content definitions, loot tables, and stable identifiers.
- Temporary inventory, permanent materials, recipes, crafting, and facilities.
- Versioned saves, atomic writes, backups, and migrations.

### 7. AI and encounters

- Perception, states, actions, navigation, recovery, and group limits.
- Encounter budgets determined by depth, zone, and objective.
- Tools to visualize navigation, states, and difficulty.

### 8. Presentation and optimization

- HUD, menus, accessibility, audio, VFX, lighting, and post-processing.
- Pooling, LOD, instancing, async loading, and CPU/GPU/memory analysis.
- Progressive replacement of placeholders after the playable loop is stable.

Executable order and exit criteria are defined in [Development milestones](development-milestones.md).

## Out of initial scope

- Cooperative mode or any other network functionality.
- Complete playable Iron Age and plains ages.
- Destructible terrain or free excavation.
- Continuous world streaming without transitions.
- Final art assets before systems and content are stabilized.
