# Consolidated design state

[Index](../README.md) · [Decisions](../decisions/decision-log.md) · [Milestones](../development-milestones.md) · [Spanish version](../../../es/proyecto/diseno/estado-del-diseno.md)

**Status:** initial, pending detailed specifications per system.

This document gathers confirmed rules so far. It takes priority over older, more general wording when differences exist.

## First release scope

- Third-person 3D action roguelike for Windows PC.
- Single-player, keyboard/mouse and gamepad.
- Full Stone Age with 50 levels.
- Checkpoints at 10, 20, 30, 40, and 50.
- Special levels at 9, 19, 29, 39, and 49.
- Level 50 as the age final trial.
- Normal levels around 4–7 minutes.
- Placeholder assets until systems and content stabilize.

Future multiplayer worlds and Remote Play Together-style integration will be designed after the first release. The future backend is initially limited to accounts, purchases, and content entitlements; it will not be gameplay authority.

## Runs, seeds, and special levels

- Each run uses the local UTC creation timestamp as seed.
- The seed is stored for reconstruction, saving, and bug reproduction.
- Special level selection changes per run and is deterministic for its seed.
- The four special families appear at least once across the five special levels.
- The fifth appearance repeats a random family.
- Same special families are not allowed in consecutive special levels.

Initial families are survival, elite challenge, objective anomaly, and boss hunt. Boss hunt uses 2 mid-bosses. If it appears twice, both are used before repeating. Allies and compositions depend on depth. Level 50 contains 1 unique final boss and is the required trial to complete the age.

## Checkpoints and run ending

On reaching a checkpoint:

- It unlocks automatically as a possible future start.
- The player decides which materials and currency to deposit permanently.
- Deposited resources stop being available for the current run.
- Non-deposited resources remain carried and at risk.
- The player may freely rebuild the active ability selection.
- The player may continue with the current setup or extract to the hub.

Extracting from a checkpoint successfully ends the run and deposits 100% of what is carried.

The player may also abandon at any time. Abandon requires confirmation, ends the run, and destroys everything carried: initial equipment, weapons, armor pieces, gems, acquired abilities, unique items, currency, and non-deposited materials. Checkpoints and already confirmed profile resources are not lost. Future exceptions must be explicitly documented.

## Death and retention

Death is involuntary defeat and does not use the same penalty as abandon.

- The player keeps 3% of stackable materials and currency for each floor completed since the last checkpoint.
- The normal maximum before the next checkpoint is 27% after nine floors.
- Retention applies only to stackable materials and currency.
- Weapons, armor, installed gems, acquired abilities, and unique items are lost.
- The formula resets when starting the next segment from a checkpoint.

## Suspension save

- Saving during a run is always intentional.
- The action is `Save and exit` from the pause menu.
- It saves the exact state and forces return to the main menu.
- There is no save-and-continue option.
- Suspension is one-use and consumed on resume.
- Death or abandon removes any suspension for that run.
- Unexpected close does not confirm progress obtained since the last permanent state.

The purpose is to allow temporary real-world interruption, not to undo gameplay consequences.

## Experience, levels, and attributes

Experience is liquidated when the run ends:

| Result | Experience kept |
| --- | ---: |
| Extraction from checkpoint | 100% |
| Death | 30% |
| Abandon outside checkpoint | 30% |
| Disconnect or unexpected close | 0% unconfirmed |

`Save and exit` does not liquidate experience; it keeps it inside the suspension.

Each level produces:

- Automatic RPG stat growth.
- Transparent assignable specialization points, conceptually similar to Pokémon EVs.

Points have total and per-attribute limits. They can be reassigned in the hub or at checkpoints by paying normal in-game currency. UI must show results before confirming. If retained experience reduces level, attributes are recalculated and invalid assignments are reverted.

Main attributes:

- **Vitality:** max health, healing received, and resistance to physical states.
- **Strength:** heavy weapons, impact damage, pushback, and enemy break.
- **Dexterity:** light weapons, ranged weapons, critical chance, and technical speed.
- **Endurance:** dodge stamina, stamina recovery, and resistance to pushback, knockdown, and interruption.
- **Focus:** energy, abilities, status effects, and resistance to mental or elemental states.

The player has no cumulative posture bar. Stability is expressed through resistance to displacement, knockdown, or interruption caused by concrete actions.

Run modifiers may add positive and negative changes to these values. They disappear when the run ends.

Confirmed derived-stat groups:

- **Survivability:** max health, physical defense, elemental defense, and healing received.
- **Resources:** max stamina, stamina regeneration, dodge cost, max energy, and energy regeneration.
- **Damage:** physical power, ability power, critical chance, critical damage, and break power.
- **Control:** resistance to interruption, pushback, knockdown, and states.

## Currency and materials

Normal currency behaves like a carried stackable material:

- It can be partially deposited at checkpoints.
- Extraction keeps 100%.
- Death applies the 3% per floor formula.
- Abandon loses 100% of non-deposited currency.
- Deposited balance can be used in the hub and checkpoints.

Premium currency or purchase entitlements, if introduced, never use these loss rules.

## Equipment and inventory

- Two interchangeable weapon slots without melee/ranged restriction.
- Four armor sets with three pieces each: head, torso, legs.
- The 12 pieces have their own stats and can be mixed.
- Pieces can be upgraded and accept gems obtained during the run.
- Upgrades and gems remain associated with their piece; losing the piece means losing them.
- Found equipment can be compared and equipped during a level.
- There is no weight system or movement penalty from load.
- Backpack is slot-limited.
- Proposed backpack base: `20 slots`; permanent expansions of `+4 slots`; proposed initial max `32 slots`.
- Equipped gear does not occupy backpack.
- Unequipped weapons, armor, and gems occupy backpack.
- Materials, ammunition, and consumables stack.
- Normal currency does not occupy a slot, but remains carried and at risk.
- Key, mission, or story items do not occupy backpack, cannot be dropped, manually destroyed, sold, or deposited as materials.
- Normal items can be dropped during a run.
- Dropped items have a technical limit of `100 slots` per active level.
- If exceeded, drops behave as FIFO queue and the oldest is automatically deleted.
- On advancing level, death, or abandon, unrecovered drops are lost.
- `Save and exit` must persist active-level drops inside expedition save.

Initial stack sizes:

| Category | Stack size |
| --- | ---: |
| Common material | `99` |
| Rare material | `20` |
| Special material | `5` |
| Small stones | `50` |
| Simple arrows | `30` |
| Heavy projectiles | `10` |
| Incendiary projectiles | `8` |
| Basic healing | `3` |
| Strong healing | `2` |
| Buffs, antidotes, utility | `5` |
| Generic gem by type/quality | `10` |
| Gem with individual stats | Does not stack |
| Weapons | Do not stack |
| Armor | Does not stack |

Detailed rules are in [Inventory and equipment](inventory-and-equipment.md).

## Gems and sockets

- Gems are high-value, high-risk resources.
- They can be deposited, carried in backpack, installed in equipment, or lost through run outcomes.
- A deposited gem is safe.
- A backpack gem is at risk.
- An installed gem grants immediate power, becomes tied to the item, and is lost if the item is lost.
- Inserting a gem has low cost or may be free.
- Removing a gem has a cost and does not destroy it.
- Inserting/removing gems is only allowed in hub or checkpoint.
- Gems cannot be changed during combat or normal exploration.
- Sockets can be added to a weapon or piece if the object has not reached its maximum.
- Adding sockets is only allowed in hub or checkpoint and costs currency/materials.
- If the object is lost, added sockets and installed gems are lost.
- Sockets are an individual object property, not a piece-role property.
- Weapons and armor can have sockets.
- Each object defines `initialSockets`, `maxSockets`, `currentSockets`, and associated costs.
- Rarity acts as a tendency, not a rigid table.
- Unique objects may have manual configurations and break normal tendencies.
- No socket colors in the first version.
- As an internal design budget, normal builds should sit around `3–5` equipped sockets and highly optimized builds around `6–8`.

## Abilities

- The Stone Age contains an initial catalog of 8 abilities.
- The player equips exactly 3 before starting a run.
- Only profile-unlocked abilities can be selected.
- That selection can be rebuilt freely at each checkpoint.
- Active abilities consume shared energy and have individual cooldowns.
- During a run, temporary upgrades can be found for active abilities.
- Temporary upgrades can reduce cost, reduce cooldown, increase damage, increase duration, add a state, modify area, or add an extra charge.
- Temporary upgrades are lost when the run ends.
- Permanent progression unlocks new abilities or upgrades outside the run.

## Ammunition and consumables

- Ranged weapons consume carried stackable ammunition.
- Each weapon declares its projectiles and preparation cycle.
- Initial physical ranged weapons do not use modern shooter reloads.
- Bow, sling, and javelin prepare each shot or throw.
- Cancelling before the shot/throw point does not consume ammunition.
- Basic ammunition should be relatively abundant; powerful/special ammunition should be limited.
- Ammunition is obtained through loot, chests, camps, corpses, rewards, environment resources, and quick crafting outside combat or at checkpoints.
- Arrows and javelins may be partially recoverable; common stones normally are not, and special ammunition is not.
- Ammunition follows stackable-material retention rules.
- There are 5 quick slots linked to actual backpack items.
- Healing uses consumables; no free flask is confirmed.
- A consumable is only removed when its animation event requests a valid commit.
- If use is interrupted before commit, the item is not consumed and no effect applies.

## Confirmed combat

- Fast action rhythm.
- Soft directional assist for melee.
- Explicit reticle aiming for ranged attacks.
- Optional hard lock-on, with target switching and break by death, distance, or prolonged visibility loss.
- While aiming ranged, the reticle has priority and allows manual correction even with lock-on.
- Dodge is universal and consumes stamina.
- Stamina is used exclusively for dodge; sprint, jump, and attacks do not consume it.
- Base stamina `100`; base dodge cost `35`; recovery delay `0.6 s`; base regeneration `30 stamina/s`.
- Dodge lasts `0.65 s`; base invulnerability runs from `0.08 s` to `0.32 s`.
- Base energy `100`; passive regeneration `5 energy/s`.
- Light, medium, and strong abilities use costs `25`, `40`, and `60`, with cooldowns `6–8 s`, `10–14 s`, and `18–25 s`.
- Equipment, gems, and attributes can modify stamina max, regeneration, and cost.
- Block and parry depend on weapon actions.
- Actions use configurable cancellation windows.
- Light attacks can cancel into dodge during recovery.
- Heavy attacks and abilities define their own windows.
- Dodge invulnerability only blocks sources marked as dodgeable; it does not prevent falls, death zones, or inevitable damage.
- During dodge, static geometry collision remains and enemy body collision is ignored.
- Attacks and impacts use configurable windows, weapon hitboxes, and one resolution per action/target.
- Action movement is divided into preparation, impact, and recovery.
- Light attacks allow more correction; heavy/charged attacks commit more.
- In ranged, reticle has priority over body orientation.
- During combat, only switching between the 2 equipped weapons, changing/using quick consumables, and pausing are allowed. Armor, gems, active abilities, assigned weapons, backpack organization, and build changes are blocked.
- Combat state ends after `6 s` outside threat, with no active enemies nearby and no recent damage.

Full input map and technical details are in [Combat and controls](combat-and-controls.md).

## Damage types

- Initial types: cut, impact, pierce, fire.
- One primary type per action during the first release.
- Each enemy may have one weakness `×1.25` and one optional resistance `×0.75`; the rest are `×1.00`.
- No absolute immunities.
- A temporary mechanical profile can replace affinities when armor breaks, a weak point is exposed, or a phase changes.
- Only one profile is active; multipliers do not stack.
- Status effects are independent from damage types.

## Status effects

- The player has no posture bar.
- Some enemies may have their own break/exposure bar.
- Breaking that special defense activates a visible punish window.
- Actions explicitly declare which states they may apply; damage type does not apply states by default.

Confirmed base states:

| State | Affects | Summary |
| --- | --- | --- |
| Interrupted | Player and enemies | Cancels current action without necessarily immobilizing. |
| Pushed | Player and enemies | Displaces the target by impact. |
| Knocked down | Player and enemies | Drops the target and requires getting up. |
| Stunned | Player and enemies | Blocks movement and actions briefly. |
| Burning | Player and enemies | Deals damage over time. |
| Slowed | Player and enemies | Reduces movement and/or action speed. |
| Vulnerable | Mainly enemies | Increases received damage for a concrete window. |
| Exposed | Specific enemies only | Result of breaking armor, guard, concentration, or another special defense. |

Same states do not stack infinitely. Reapplying a state refreshes duration or increases accumulation up to a cap. Interruption, pushback, knockdown, and stun have control priority.

Prototype ranges:

| State | Player | Enemies |
| --- | ---: | ---: |
| Interrupted | Instant + short recovery | Instant + short recovery |
| Pushed | `0.20–0.40 s` | `0.20–0.60 s` |
| Knocked down | `1.00–1.40 s` | `1.50–2.50 s` |
| Stunned | `0.50–0.90 s` | `1.00–2.00 s` |
| Burning | `3–5 s` | `4–8 s` |
| Slowed | `2–4 s` | `3–6 s` |
| Vulnerable | Rare or N/A | `3–6 s` |
| Exposed | N/A | `4–8 s` |

## Damage, criticals, and weak points

- Damage starts from weapon power, action coefficient, scaling with one or two attributes, and build modifiers.
- Defense uses `K / (K + Defense)`, not direct subtraction. Initial prototype `K = 100`.
- Affinity and, when applicable, one critical multiplier are applied afterward.
- Minimum valid damage is 1.
- Internal calculation uses decimals and displayed damage rounds to nearest integer.
- Critical chance depends on build, base multiplier is `×1.50`, initial chance cap is `50%`, and initial max critical damage is `×2.00`.
- Hitting a weak point guarantees critical, but does not stack with random critical.
- Weak points can be permanent, temporary, or conditional and require visual communication.
- Normal hits from behind have no bonus; back executions are contextual actions.

## Bestiary and discovered information

- The player does not know all affinities from the start.
- Combat gives immediate feedback through `Effective`, `Resisted`, or normal damage without special message.
- The bestiary records information through repeated evidence.
- It may record weakness, resistance, discovered weak points, effective states, and known drops.
- Bosses may reveal information by phase.
- It is consulted outside combat or from pause.
- Initially it shows categories, not exact internal numbers.
- Advanced information may be unlocked later.

## Control rebinding

- All controls are rebindable.
- Initial presets: keyboard/mouse, Xbox gamepad, and accessibility/simple.
- If an input is already used, the system warns and allows replace or cancel.
- Duplicates are allowed only when they do not share context.
- Movement, camera, primary attack, dodge, interact, and pause cannot be unassigned.
- Restore defaults is required.
- UI prompts update according to active input.

Ranged weapons have primary and secondary actions, normally shot and aim or alternative function. Melee weapons use contextual repertoires that may include light chain, heavy/charged attack, post-dodge attack, sprint/aerial attack, and defensive/technical action.

## Confirmed content

| Category | Amount |
| --- | ---: |
| Standard enemies | 6 |
| Elite variants | 2 |
| Mid-bosses | 2 |
| Final boss | 1 |
| Weapons | 6 |
| Abilities | 8 |
| Armor sets | 4 |
| Armor pieces | 12 |
| Special level families | 4 |

## Open detailed design

- Backpack sorting, filters, and detailed UI.
- Costs and requirements for permanent backpack expansions.
- Experience curves, max level, and specialization limits.
- Attribute reassignment costs.
- Concrete socket costs, gem removal costs, and gem catalog.
- Rarity and socket generation rules by depth.
- Concrete coefficients per weapon, action, ability, and enemy.
- Final values after playtesting for stamina, energy, cooldowns, invulnerability, states, defense, and criticals.
- Exact attribute scaling curves.
- Final catalog of abilities, weapons, ammunition, applied states, and temporary upgrades.
- Ammunition crafting details and material costs.
- Advanced unlockable bestiary information rules.
- Future exceptions to total equipment loss.
