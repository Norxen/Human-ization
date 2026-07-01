# Technical architecture

[Home](../../../README.en.md) · [Project index](README.md) · [Vision and roadmap](vision-and-roadmap.md) · [Milestones](development-milestones.md) · [Spanish version](../../es/proyecto/arquitectura-tecnica.md)

## Platform and stack

- Unity 6 LTS, using the stable patch available when the project is created.
- Universal Render Pipeline (URP).
- C# and assembly definitions to delimit dependencies.
- Input System for keyboard, mouse, and gamepad.
- Cinemachine for cameras.
- AI Navigation to build navigation over generated levels.
- Unity Test Framework and profiling tools.
- Windows PC as the first platform.

Exact editor and package versions will be fixed in `ProjectVersion.txt`, `Packages/manifest.json`, and `Packages/packages-lock.json` when the Unity project is created. They should not be upgraded during a milestone without a recorded decision and a full test run.

## Architecture boundaries

The solution separates five responsibilities:

1. **Domain:** combat, objectives, progression, and result rules, without unnecessary scene dependencies.
2. **Unity runtime:** components, physics, animation, navigation, cameras, and presentation.
3. **Content:** immutable authoring definitions through ScriptableObjects and validated tables.
4. **Persistence:** versioned DTOs, serialization, migration, and safe writing.
5. **Tools:** validators, visualizations, content generators, and debug panels.

A bootstrap scene acts as the composition root and builds services with their dependencies. Global singletons without explicit lifecycle are avoided. Events must have a defined owner and scope to prevent persistent subscriptions across expeditions.

Minimum scene flow:

```text
Bootstrap -> Hub -> Loading transition -> Generated level
                ^                         |
                +-------------------------+
```

## Procedural generation

### Contract

A generation request contains at least:

- Local UTC timestamp used as root seed and generator version.
- Age, biome, and depth.
- Level type: normal, special, or final.
- Compatible objectives and modifiers.
- Encounter and resource budgets.

The result contains:

- Mesh and collision chunks.
- Traversal graph and critical path.
- Objective, encounter, reward, and exit zones.
- Classified points and surfaces for decoration and audio.
- Navigation data.
- Validation report and generation metrics.

Concepts should be expressed through types equivalent to `AgeDefinition`, `BiomeDefinition`, `LevelRecipe`, `SpecialLevelDefinition`, `GenerationRequest`, `IGenerationStage`, `GeneratedLevelData`, and `ILevelValidator`. Final names may adapt to project conventions, but responsibilities must not be mixed.

### Deterministic pipeline

1. Derive independent seeds for topology, geometry, objectives, encounters, and decoration.
2. Create a macro graph with guaranteed critical path and optional branches.
3. Reserve spaces for entrance, objectives, rewards, and exit.
4. Build a 3D density field and carve chambers, tunnels, and vertical connections.
5. Apply biome noise and shape rules.
6. Convert the field into chunks using marching cubes.
7. Create colliders and classify floors, walls, ceilings, slopes, and edges.
8. Build navigation and special links compatible with walking, running, and jumping.
9. Place objectives, encounters, resources, decoration, and audio.
10. Validate connectivity, free space, slopes, jumps, and objective compatibility.
11. On failure, retry with a derived seed and record the cause.

The same input and generator version must produce the same logical result. Cosmetic elements that do not affect gameplay should also use controlled seeds to simplify saves and bug reproduction.

### Restrictions

- Fully three-dimensional natural environment: tunnels, ceilings, uneven height, and ledges.
- Immutable terrain during play; mining happens on placed nodes.
- Critical path plus branches, without backtracking between completed levels.
- Generation, validation, navigation, and population within a 10-second target budget on the reference PC.
- One playable level loaded at a time; the previous level unloads when advancing.

Jobs, Burst, buffer pooling, and async generation are introduced after measuring the prototype. Correctness and reproducibility come before optimization.

## Character, camera, and input

The player uses a kinematic motor with capsule, explicit ground checks, and custom control for slopes, steps, jumping, knockback, and aerial movement. Main control does not depend on non-deterministic physical forces.

The camera supports orbit, environment collision, contextual framing, and a mode compatible with ranged aiming. Input System actions have equivalent schemes for keyboard/mouse and gamepad. The UI must show prompts for the active device and allow rebinding.

## Combat

Shared systems include:

- Health, damage, resistances, and temporary invulnerability.
- Reactions, interruptions, knockback, and death.
- Hitboxes, hurtboxes, projectiles, and damage attribution.
- Damage sources classified as dodgeable or inevitable.
- Instant effects, periodic effects, and states.
- Ability costs, cooldowns, and modifiers.
- Idempotent commits for inventory actions triggered by animation events.
- Reusable combat actions for player and enemies.
- Damage types: cut, impact, pierce, and fire, with one primary type per action.
- Individual affinity profile with one weakness, optional resistance, and no immunities.
- Temporary mechanical profile replacing the normal profile without stacking multipliers.
- Single damage pipeline: power, action, attributes, build, defense, affinity, and critical.
- Defense reduction through `K / (K + Defense)` and minimum valid damage of 1.
- Weak points with their own collider that guarantee one critical.
- Back executions modeled as contextual actions, not as a global positional multiplier.

Definitions equivalent to `WeaponDefinition`, `AbilityDefinition`, `ArmorSetDefinition`, `DamageContext`, and effect specs contain configuration; they do not execute scene-dependent logic themselves.

### Initial specification: combat and controls

The initial specification is maintained in [Combat and controls](design/combat-and-controls.md). Hybrid targeting, control map, two weapon slots, three abilities, dodge-only stamina, ability energy, contextual melee repertoires, configurable cancellation windows, base states, equipment switching, ammunition, bestiary, and control rebinding are confirmed.

Numerical values for stamina, energy, cooldowns, invulnerability, states, defense, and criticals are prototype values. They may be implemented as initial configuration, but must not be treated as final balance until playtested.

Still handled as content and balance data:

- Concrete coefficients per weapon, action, ability, and enemy.
- Exact attribute scaling curves.
- Final catalog of weapons, abilities, ammunition, applied states, and temporary upgrades.
- Ammunition crafting material costs.
- Advanced unlockable bestiary information.

## Objectives and level cycle

Objective definitions produce runtime instances with their own state. Conditions can be composed through all, any, and required-count operators.

Initial objective families:

- Defeat specific enemies or complete encounters.
- Collect and, when applicable, deliver resources.
- Activate or defend world devices.

The generator reserves compatible zones before placing each objective. The level cycle controls initialization, activation, tracking, completion, reward, exit opening, saving, and transition. The UI observes this state without deciding rules.

## AI and encounters

AI consists of perception, navigation, action selection, behavior states, and presentation. Enemies must recover from invalid destinations, unreachable players, and temporary blocks.

An encounter director calculates budgets from depth, zone type, objective, special rules, and player state. Difficulty increases should prioritize compositions and behaviors before health/damage multipliers.

The first age contains exactly 6 standard enemies, 2 elite variants, 2 mid-bosses, and 1 final boss as the production budget.

## Data, loot, and economy

All content has a stable identifier independent from its visible name. References between definitions are validated in the editor.

Main data includes:

- Weapons, abilities, and armor sets.
- Per-object socket profiles, gems, installed upgrades, and associated costs.
- Materials with individual death-retention rules.
- Loot tables and reward choices.
- Recipes, costs, and hub facilities.
- Enemies, actions, encounters, objectives, and level modifiers.

ScriptableObjects represent authoring configuration, not mutable expedition state. Runtime state is created in separate objects.

Inventory uses slots, not weight. Normal currency does not occupy a slot, but is treated as carried and at-risk. Key, mission, or story objects are stored outside the backpack and cannot be dropped, destroyed, sold, or manually deposited.

Dropped objects in the active level use a technical limit of `100 slots` per level. If exceeded, the system automatically deletes the oldest drop using a FIFO queue. This protects performance and save size; it must not be treated as visible economy.

Sockets are an individual property of each weapon or piece. Rarity influences generation as a tendency, but unique items may manually declare their configuration. Installed gems and added sockets are part of the runtime item state and are lost if the item is lost.

## Persistence

### Permanent profile

The profile stores checkpoints, deposited materials, recipes, facilities, unlocked content, settings, and schema version.

### Active expedition

The expedition save stores seed, generator version, depth, player configuration, temporary resources, objectives, player state, and modified entity identifiers.

On load, the system regenerates the level from the seed and applies a diff set: killed enemies, collected loot, updated objectives, activations, active-level dropped items, and other persistent states. Complete meshes are not serialized unless a test proves reconstruction is not viable.

### Safety

- Write to temporary file, validate, and atomically replace.
- Backup the last valid profile.
- Saves have schema version and explicit migrations.
- Controlled rejection of saves incompatible with another generator version.
- Automatic checkpoint unlock and separate transactions for player-selected deposits.
- Safety save before entering an expedition.
- `Save and exit` creates a one-use suspension and forces the active session to end.
- Unexpected close does not confirm progress obtained during the run.

DTOs equivalent to `ProfileSave` and `RunSave` do not expose Unity components or scene object references directly.

## UI, audio, and presentation

UI includes HUD, objectives, inventory, equipment, reward choice, checkpoints, hub, pause, saving, settings, and accessibility. Every interactive screen must be navigable with gamepad and show visible focus.

Audio uses music states, zone ambience, and grouped effect playback. VFX, animation, lighting, and post-processing are introduced first with placeholders and replaced after the loop stabilizes.

## Performance and observability

- 60 FPS target on a documented reference PC before final optimization.
- 10-second maximum target budget for generating and preparing a level.
- Separate profiling for CPU, GPU, memory, GC, navigation, generation, and AI.
- Pooling for high-frequency entities and effects when measured improvements justify it.
- Generation metrics: time per stage, retries, triangles, memory, and navigable coverage.
- Runtime panel and gizmos for seeds, routes, zones, objectives, encounters, and AI states.

## Preparation for future multiplayer modes

The first release contains no networking. Multiplayer worlds and Remote Play Together are addressed later. To avoid obvious blockers:

- Entities and content use stable identifiers.
- Rules receive explicit commands and emit observable results.
- Presentation and simulation keep separate responsibilities.
- Shareable state does not depend on direct scene references.

Transport, prediction, or authority abstractions will not be built until cooperative play formally enters scope.

## Automated validation

Editor tools must reject duplicate identifiers, missing references, empty loot tables, impossible recipes, objectives incompatible with biomes, and content without provisional presentation. Full tests and criteria are in [Development milestones](development-milestones.md#milestone-8--scaling-optimization-and-release).
