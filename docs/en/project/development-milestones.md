# Development milestones

[Home](../../../README.en.md) · [Project index](README.md) · [Vision and roadmap](vision-and-roadmap.md) · [Technical architecture](technical-architecture.md) · [Spanish version](../../es/proyecto/hitos-de-desarrollo.md)

This document orders work by dependencies. Checkboxes represent verifiable outcomes, not artificial time estimates. A milestone only ends when all exit criteria are met.

## Milestone 0 — Project foundation

**Dependencies:** none.

### Deliverables

- [ ] Create the project with the current Unity 6 LTS patch and URP.
- [ ] Pin editor and package versions.
- [ ] Configure Input System, Cinemachine, AI Navigation, and Test Framework.
- [ ] Establish bootstrap, hub, loading, and generated-level scenes.
- [ ] Create assembly definitions and domain/runtime/content/persistence/editor/test boundaries.
- [ ] Configure logging, debug panel, and content conventions.
- [ ] Add a minimal executable scene with keyboard/mouse and gamepad detection.

### Exit criteria

- [ ] The project opens without errors in the pinned version.
- [ ] EditMode and PlayMode tests can run from editor and command line.
- [ ] Bootstrap -> Hub -> Level -> Hub flow works without missing references.
- [ ] No global singleton exists without documented owner or lifecycle.

## Milestone 1 — Volumetric generation prototype

**Dependencies:** Milestone 0.

### Deliverables

- [ ] Implement derived seeds and a reproducible stage pipeline.
- [ ] Generate a graph with critical path and branches.
- [ ] Build density fields with chambers, tunnels, ceilings, heights, and ledges.
- [ ] Generate chunks through marching cubes with colliders and surface classification.
- [ ] Reserve entrance, objective zones, rewards, and exit.
- [ ] Build runtime navigation and links compatible with walking, running, and jumping.
- [ ] Implement validation, retries with derived seeds, and failure reports.
- [ ] Add gizmos for density, graph, critical path, zones, and navigation.
- [ ] Create the initial Stone Age cave biome profile.

### Exit criteria

- [ ] Same seed and version produce the same logical result.
- [ ] Hundreds of automated seeds have a valid path between entrance, objectives, and exit.
- [ ] Objectives never appear outside compatible zones.
- [ ] There is no modifiable terrain during play.
- [ ] Generation, validation, navigation, and population meet the 10-second target on the reference PC.
- [ ] Failures record seed, stage, and reproducible cause.

## Milestone 2 — Movement, camera, and input

**Dependencies:** Milestone 1 to validate movement over real geometry.

### Deliverables

- [ ] Implement a kinematic motor with ground, slopes, steps, running, and jumping.
- [ ] Add knockback and recovery from invalid positions.
- [ ] Implement orbital camera, collision, and contextual framing.
- [ ] Create equivalent schemes for keyboard/mouse and gamepad.
- [ ] Implement device detection and control rebinding.
- [ ] Add tests for slopes, gaps, low ceilings, and generated vertical links.

### Exit criteria

- [ ] The character traverses validated routes without clipping through or getting trapped in the mesh.
- [ ] Keyboard/mouse and gamepad can complete the same test circuit.
- [ ] The camera does not cross the environment or permanently lose the player.
- [ ] Prompts reflect the active device.

## Milestone 3 — Combat specification and base

**Dependencies:** Milestone 2.

### Mandatory design gate

- [x] Approve melee and ranged targeting.
- [x] Approve complete control map.
- [x] Approve equipment and ability slots.
- [x] Approve dodge, stamina, and ability resources.
- [x] Approve cancellation model; exact implementation windows remain configurable values.
- [x] Approve state and equipment-switching rules.
- [x] Approve carried ammunition and quick consumables.
- [x] Approve consumable commit and damage-type invulnerability.
- [x] Approve damage types, affinities, and temporary mechanical profiles.
- [x] Approve structural damage formula and defense curve.
- [x] Approve criticals, weak points, and contextual back attacks.

### Deliverables after approval

- [ ] Implement health, damage, resistances, death, and reactions.
- [ ] Implement hitboxes, hurtboxes, projectiles, and damage attribution.
- [ ] Implement affinity profiles and temporary replacement without stacking.
- [ ] Implement calculation pipeline, modifier detail, and defense curve.
- [ ] Implement criticals, weak-point colliders, and contextual executions.
- [ ] Implement cooldowns, costs, effects, and states.
- [ ] Create reusable player and enemy actions.
- [ ] Integrate provisional animation and telegraphing.
- [ ] Test at least one melee weapon, one ranged weapon, and one ability before scaling content.

### Exit criteria

- [ ] Combat specification contains no open decisions that block content.
- [ ] An impact applies damage only the intended number of times.
- [ ] Costs, cooldowns, invulnerability, and states follow approved rules.
- [ ] Equivalent inputs produce equivalent actions on both devices.
- [ ] Tools show hitboxes, states, and damage context.

## Milestone 4 — Objectives and vertical loop

**Dependencies:** Milestones 1–3.

### Deliverables

- [ ] Implement composable combat, collection, and activation/defense conditions.
- [ ] Implement level state and lifecycle.
- [ ] Integrate objective tracking, rewards, and exit activation.
- [ ] Implement transition to next level without backtracking.
- [ ] Create a normal recipe and prototypes of the 4 special families.
- [ ] Create a standalone age finale prototype.

### Exit criteria

- [ ] Each objective family can generate, progress, complete, and restore from save.
- [ ] The generator rejects incompatible objective and biome combinations.
- [ ] A player can complete a level, reward, and transition sequence.
- [ ] The 4 special families modify rules and are not only visual changes.

## Milestone 5 — Builds, economy, and saving

**Dependencies:** Milestone 4.

### Deliverables

- [ ] Implement initial equipment, loot, slot-limited backpack, and reward choices.
- [ ] Separate expedition inventory from permanent materials.
- [ ] Implement material retention, recipes, crafting, and hub facilities.
- [ ] Implement checkpoints at 10, 20, 30, 40, and 50 with player-selected partial deposit.
- [ ] Implement checkpoint selection and balanced initial packages.
- [ ] Implement `ProfileSave`, `RunSave`, versions, and migrations.
- [ ] Implement `Save and exit`, one-use suspension, and reconstruction from seed plus diffs.
- [ ] Implement atomic writes, backup, and safety save before expeditions.

### Exit criteria

- [ ] A checkpoint unlocks automatically and each selected deposit is safely confirmed.
- [ ] Continuing immediately preserves the current configuration.
- [ ] A new expedition from a checkpoint does not restore the previous configuration.
- [ ] Death keeps 3% of stackable materials and currency per floor completed since checkpoint.
- [ ] Extraction keeps 100% and abandon loses everything carried.
- [ ] Experience liquidates 100% at checkpoint, 30% on death/abandon, and 0% on unexpected close.
- [ ] Manual save loading restores player, objectives, entities, and loot.
- [ ] A corrupt file does not destroy the last valid profile.
- [ ] Resume consumes suspension and unexpected close does not confirm run progress.

## Milestone 6 — AI, encounters, and Stone Age content

**Dependencies:** Milestones 3–5.

### Deliverables

- [ ] Implement perception, navigation, states, actions, and AI recovery.
- [ ] Implement encounter director and budgets.
- [ ] Create 6 standard enemies.
- [ ] Create 2 elite variants.
- [ ] Create 3 bosses.
- [ ] Create the planned 6 weapons.
- [ ] Create the planned 8 abilities.
- [ ] Create the planned 4 armor sets.
- [ ] Add pooling and group limits when profiling justifies it.
- [ ] Add tools for navigation, AI states, and difficulty.

### Exit criteria

- [ ] All enemies can navigate, attack, react, and recover from invalid destinations.
- [ ] Encounters respect budgets and safe spawn zones.
- [ ] The 2 mid-bosses and final boss have differentiated patterns and telegraphing.
- [ ] Weapons, abilities, and armor cover melee, ranged, and effect-based builds.
- [ ] Content budget is complete without exceeding it.

## Milestone 7 — UI, audio, and presentation

**Dependencies:** Milestones 4–6.

### Deliverables

- [ ] Implement HUD and objective tracking.
- [ ] Implement inventory, equipment, and reward selection.
- [ ] Implement hub, checkpoints, pause, saving, settings, and accessibility.
- [ ] Ensure complete gamepad navigation and visible focus.
- [ ] Add music states, zone ambience, and grouped SFX.
- [ ] Integrate coherent provisional animation, VFX, lighting, and post-processing.
- [ ] Evaluate through playtests whether minimap or navigation help is needed.

### Exit criteria

- [ ] Full game flow can be completed without mouse.
- [ ] UI communicates objectives, rewards, exit risks, and save state.
- [ ] Important enemy attacks have legible visual and audio cues.
- [ ] No screen gets blocked by focus loss or device change.

## Milestone 8 — Scaling, optimization, and release

**Dependencies:** Milestones 0–7.

### Deliverables

- [ ] Configure full 50-level progression.
- [ ] Schedule specials at 9, 19, 29, 39, and 49.
- [ ] Complete the level 50 finale.
- [ ] Balance the five checkpoint-separated segments.
- [ ] Run seed fuzzing and complete-session tests.
- [ ] Profile CPU, GPU, memory, GC, navigation, generation, saving, and AI.
- [ ] Apply LOD, instancing, pooling, occlusion, and async work according to measurements.
- [ ] Replace priority placeholders after content is stable.
- [ ] Prepare builds, failure logging, and release checklist.

### Exit criteria

- [ ] All 50 levels can be completed from the beginning and each checkpoint.
- [ ] Levels 9/19/29/39/49 use the 4 special families with controlled variety.
- [ ] Level 50 concludes the Stone Age and records completion.
- [ ] Hundreds of seeds meet connectivity; invalid ones retry without blocking play.
- [ ] Generation target percentile stays within 10 seconds on the reference PC.
- [ ] The game maintains the defined 60 FPS target on the reference PC.
- [ ] Tests cover interrupted saves, corruption, migrations, and version changes.
- [ ] No progress deposited at checkpoints is lost.
- [ ] Final content includes 6 enemies, 2 elites, 3 bosses, 6 weapons, 8 abilities, 4 armor sets, and 4 special families.

## Minimum test matrix

| Area | EditMode | PlayMode | Manual session |
| --- | --- | --- | --- |
| Generation | Determinism, graphs, validators | Navigation and objectives | Legibility and variety |
| Combat | Damage, costs, states | Impacts, animation, input | Rhythm and balance |
| Objectives | Composition and compatibility | Full cycle | Clarity and variety |
| Persistence | DTO, migrations, corruption | Save/load and checkpoints | Unexpected close |
| AI | Action selection | Navigation and recovery | Difficulty and telegraphing |
| UI | Content validators | Focus and device change | Gamepad flow |
| Performance | Generation metrics | CPU, GC, and memory | Full 50-level session |

## Global definition of done

An element is done only when:

- [ ] It meets functional criteria.
- [ ] It has tests proportional to its risk.
- [ ] It logs errors with enough context to reproduce them.
- [ ] It introduces no broken content references.
- [ ] It works with keyboard/mouse and gamepad when interactive.
- [ ] It has been profiled if it participates in a frequent execution path.
- [ ] Its documentation reflects implemented behavior.
