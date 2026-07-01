# Combat and controls

[Index](../README.md) · [Consolidated design](design-status.md) · [Decisions](../decisions/decision-log.md) · [Spanish version](../../../es/proyecto/diseno/combate-y-controles.md)

**Status:** initial specification with prototype values. Structural rules are confirmed; numbers must be validated through playtesting before becoming final balance.

## Principles

- Fast action combat, with no stamina cost for attacks, sprint, or jump.
- Universal dodge and additional defenses determined by weapon.
- Mixed builds with melee, ranged, abilities, armor, and gems.
- Functional parity between keyboard/mouse and Xbox gamepad.
- Action windows belong to configurable data, not scattered component conditions.

## Combat equipment

- The player has 2 interchangeable weapon slots.
- Each slot accepts melee or ranged weapons.
- Only one weapon is active; switching replaces the full repertoire.
- The player equips 3 abilities from an initial catalog of 8.
- Abilities are preselected before a run and can be changed freely at checkpoints.
- Armor has 3 pieces: head, torso, legs.
- The Stone Age contains 4 sets, 12 pieces total.
- Pieces can be mixed, upgraded, and socketed with gems.

### Equipment switching

Allowed during exploration:

- Change equipped weapons.
- Change armor.
- Change gems if the inventory system supports it.
- Change quick consumables.
- Reorganize backpack.

Allowed during combat:

- Switch between the 2 already equipped weapons.
- Change selected quick consumable.
- Use quick consumables.
- Open pause menu.

Not allowed during combat:

- Change armor.
- Change gems.
- Change active abilities.
- Change weapons assigned to the 2 slots.
- Freely reorganize backpack.
- Modify build.

Allowed at checkpoint:

- Freely change the 3 active abilities.
- Manage inventory.
- Deposit materials and currency.
- Change equipment.
- Upgrade or equip gems if available.

The `in combat` state starts when an enemy detects/attacks the player, when the player damages an enemy, or when the player alerts enemies. It ends when no active enemies are nearby, no recent damage was caused or received, and `6 s` pass outside threat.

### Abilities during the run

- The player enters the run with 3 abilities chosen from profile-unlocked abilities.
- Those 3 active abilities can only be changed at checkpoints.
- Changing them at checkpoints is free.
- During a run, temporary upgrades for active abilities can be found.
- Temporary upgrades can reduce cost, reduce cooldown, increase damage, increase duration, add a state, modify area, or add an extra charge.
- Temporary upgrades are lost when the run ends.
- Permanent progression unlocks new abilities or upgrades outside the run.
- The first version does not directly convert temporary run upgrades into permanent upgrades.

## Weapon actions

Ranged weapons provide a primary and secondary action, normally shooting and aiming, although a definition may provide an alternative function.

Melee weapons use a contextual repertoire that may include:

- Light attack chain.
- Heavy or charged attack.
- Post-dodge attack.
- Sprint or aerial attack.
- Defensive or technical action.
- Variants by tap, hold, and character state.

Dodge is universal. Block and parry only exist when the active weapon provides them.

## Targeting

- Melee uses soft directional assist.
- Ranged aiming uses an explicit reticle.
- Hard lock-on is optional and works as toggle.
- Target can be changed with the right stick or equivalent lateral mouse movement.
- Lock ends on death, max distance, or visibility loss for a configurable margin.
- While aiming ranged, the reticle has priority. If lock exists, it starts centered on target and allows manual correction.
- Gamepad aim assist has `Off`, `Low`, or `Normal`.
- Assist applies slight slowdown over target and moderate magnetism when firing.
- It never selects offscreen or non-visible targets.
- Mouse has no aim assist.

## Resources

### Stamina

- Used exclusively for dodge.
- Base max stamina: `100`.
- Base dodge cost: `35`.
- Allows 2 safe dodges from full stamina.
- A third dodge requires recovering at least `5` stamina.
- Stamina is consumed at dodge start.
- If stamina is insufficient, dodge does not execute.
- Stamina does not regenerate during dodge.
- After dodging, there is a delay before recovery.
- Base recovery delay: `0.6 s`.
- Base regeneration after delay: `30 stamina/s`.
- Attributes, equipment, and gems may modify parameters.
- Sprint, jump, and attacks do not consume stamina.

### Energy

- The 3 active abilities consume a shared energy pool.
- Base max energy: `100`.
- Base passive regeneration: `5 energy/s`.
- Each ability has its own cost and cooldown.
- An ability requires enough energy and available cooldown.
- Focus modifies max energy, energy regeneration, ability power/duration, and state effectiveness from abilities.
- Equipment, gems, and run modifiers may increase regeneration, reduce costs, increase max energy, or improve cooldowns.
- Energy recovery does not depend on hitting enemies by default.
- Some weapons, gems, or abilities may recover energy on hit, kill, or enemy exposure as special effects.

Base ability costs and cooldowns:

| Category | Cost | Cooldown |
| --- | ---: | ---: |
| Light | `25` | `6–8 s` |
| Medium | `40` | `10–14 s` |
| Strong | `60` | `18–25 s` |

### Ammunition

- Ranged weapons consume carried ammunition.
- Each weapon declares compatible projectile types and loading/preparation behavior.
- Bows, slings, and future weapons may use different preparation cycles.
- Ammunition occupies inventory stacks and follows deposit, death, and abandon rules for stackable materials.
- Initial physical ranged weapons do not use modern shooter reloads.
- Physical ranged weapons prepare each shot.
- Cancelling before the shot/throw point does not consume ammunition.
- Manual reload only appears when a future weapon definition explicitly requires it.

Prototype ammunition:

| Ammunition | Stack size | Use |
| --- | ---: | --- |
| Small stones | `50` | Sling; low damage, very common. |
| Simple arrows | `30` | Bow; reliable damage. |
| Heavy projectiles | `10` | Javelins/heavy throws; high damage or break. |
| Incendiary projectiles | `8` | Fire or state; rare. |

Obtained through:

- Direct loot in levels, chests, camps, corpses, and rewards.
- Environment resources.
- Quick crafting outside combat or at checkpoints.
- Slightly build-adaptive common ammunition appearance, without guaranteeing infinite resources.

Partial recovery:

- Normal arrows: partially recoverable after combat.
- Javelins/heavy projectiles: recoverable if stuck or accessible.
- Common stones: normally not worth recovering.
- Incendiary and special ammunition: not recoverable.

Basic ammunition should be relatively abundant. Powerful/special ammunition should be limited. Initial goal: physical ranged is a real option for Dexterity/equipment builds without removing melee relevance.

## Attributes and derived stats

Main attributes:

| Attribute | Main role | Affects |
| --- | --- | --- |
| Vitality | Physical survivability | Max health, healing received, physical state resistance. |
| Strength | Raw physical power | Heavy weapons, impact damage, pushback, enemy break. |
| Dexterity | Precision and offensive agility | Light weapons, ranged weapons, critical chance, technical speed. |
| Endurance | Body stamina | Dodge stamina, stamina recovery, pushback/knockdown/interruption resistance. |
| Focus | Mental and energy control | Energy, abilities, status effects, mental/elemental resistance. |

Endurance is not a player posture bar. The player has no cumulative posture. Stability is represented through resistance to displacement, knockdown, or interruption from concrete attacks.

### Survivability

| Stat | Definition |
| --- | --- |
| Max health | Total damage before death. Scales mainly with Vitality. |
| Physical defense | Reduces Cut, Impact, and Pierce through the defense formula. Comes from armor, upgrades, gems, and some attributes. |
| Elemental defense | Reduces Fire damage. Comes from armor, gems, consumables, or effects. |
| Healing received | Modifier to received healing. Scales with Vitality, equipment, and effects. |

### Resource stats

| Stat | Definition |
| --- | --- |
| Max stamina | Resource used exclusively for dodge. Scales with Endurance and equipment. |
| Stamina regeneration | Recovery speed after delay. Scales with Endurance. |
| Dodge cost | Cost to perform a dodge. Modified by equipment, gems, or effects. |
| Max energy | Shared resource for active abilities. Scales with Focus. |
| Energy regeneration | Passive base `5 energy/s`, modified by Focus, equipment, gems, and special effects. |

### Damage

| Stat | Definition |
| --- | --- |
| Physical power | Offensive base for physical weapons. Scales with Strength and/or Dexterity depending on weapon/action. |
| Ability power | Offensive or utility base for abilities. Scales with Focus and, if applicable, a secondary attribute. |
| Critical chance | Chance to apply random critical. Depends on Dexterity, equipment, gems, and effects. |
| Critical damage | Multiplier from critical or weak point. Confirmed base: `×1.50`. |
| Break power | Ability to fill break bars on specific enemies. Depends on Strength, weapon, and action. |

### Control

| Stat | Definition |
| --- | --- |
| Interruption resistance | Reduces chance/severity of certain hits cancelling player actions. Does not prevent damage. |
| Pushback resistance | Reduces forced displacement distance/intensity. |
| Knockdown resistance | Reduces chance, accumulation, or duration of knockdowns. |
| State resistance | Reduces duration or accumulation of states. Initially general; split only if balance requires. |

## Cancellation and invulnerability

- Each action defines cancellation and commitment windows.
- Light attacks may cancel into dodge during recovery.
- Heavy attacks and abilities define their own windows.
- Dodge has a configurable invulnerability window.
- Invulnerability only ignores sources marked as dodgeable: compatible attacks, projectiles, and traps.
- Falls, death zones, and inevitable damage ignore invulnerability.
- Without lock-on, dodge direction is camera-relative.
- With lock-on, forward approaches target, backward retreats, sides orbit.
- Without directional input, dodge retreats from locked target or backward relative to character.
- Dodge consumes stamina on start and does not execute without enough resource.
- During active phase, it collides with static geometry but ignores enemy body collision.
- Base dodge duration: `0.65 s`.
- Base invulnerable window: `0.08 s` to `0.32 s`.
- Total base invulnerability: `0.24 s`.
- Before `0.08 s`, startup remains vulnerable.
- After `0.32 s`, displacement and recovery are vulnerable.

Each attack divides movement control into preparation, active phase, and recovery. Preparation allows partial orientation, active phase limits/blocks turning, and recovery gradually restores control. Movement is driven by action data through the motor, not raw root motion.

### Movement and turning by action type

| Action type | Preparation turn | Impact turn | Movement |
| --- | --- | --- | --- |
| Light attack | High | Low/medium | Short advance. |
| Light chain | Medium | Low | Accumulated short advance. |
| Heavy attack | Medium | Very low | Medium/strong advance. |
| Charged attack | Low | Almost none | Strong or fixed advance. |
| Post-dodge attack | High at start | Low | Directional advance. |
| Aerial attack | Medium | Low | Controlled fall/impulse. |
| Ability | Variable | By definition | By ability. |
| Unaired shot | High | High | Reduced movement. |
| Aimed shot | High with reticle | High with reticle | Slow movement. |

Light attacks forgive more correction. Heavy and charged attacks commit more. In ranged, reticle has priority over body orientation.

## Hit detection

- Melee hitboxes attach to weapon bones.
- Animation timings activate/deactivate impact windows.
- Each action has an identifier and may hit each target once, unless declared multi-hit.
- Projectiles use continuous or swept detection to avoid passing through fast targets.
- Animation events signal timings; the combat system is solely responsible for resolving and applying damage.

## Types, affinities, and vulnerabilities

Initial types:

- **Cut**.
- **Impact**.
- **Pierce**.
- **Fire**.

Each offensive action has one primary type. The first release does not split one hit into multiple type components.

### Affinity profile

Each enemy can declare:

- One weakness maximum: `×1.25`.
- One optional resistance maximum: `×0.75`.
- Normal damage for remaining types: `×1.00`.
- No absolute immunity.

Affinities belong to the individual enemy. Families serve as authoring presets but do not impose a global table.

### Temporary mechanical profile

Advanced enemies, elites, and bosses can temporarily replace their profile when the player activates a visible mechanic such as breaking armor, exposing a weak point, interrupting an attack, or changing a phase.

- Only one profile is active at a time.
- The temporary profile replaces the normal one; multipliers do not stack.
- It is still limited to one weakness and one optional resistance.
- Normal enemies do not need mechanical vulnerabilities.
- Elites may have one simple temporary mechanic.
- Bosses may change profiles by phases or breakable parts.

Example:

| Armored knight state | Cut | Impact | Pierce | Fire |
| --- | ---: | ---: | ---: | ---: |
| Armor intact | ×0.75 | ×1.25 | ×1.00 | ×1.00 |
| Armor broken | ×1.00 | ×1.00 | ×1.25 | ×1.00 |

Feedback uses damage number/color and brief `Effective` or `Resisted` messages. Mechanical changes require visual and audio signals. A bestiary can record affinities discovered through combat or other information sources.

### Status effects

Status effects are independent from damage type. Cut does not automatically cause bleeding and Fire does not necessarily apply burning. Each action explicitly declares which state it can apply, with what accumulation, duration, or condition.

The player has no posture bar. Enemies can interrupt the player through concrete action effects: interruption, pushback, knockdown, stun, or grab. Some enemies may have their own break bar.

| State | Affects | Definition |
| --- | --- | --- |
| Interrupted | Player and enemies | Cancels current action, but does not necessarily immobilize. |
| Pushed | Player and enemies | Applies forced displacement by impact. |
| Knocked down | Player and enemies | Drops the target and forces it to stand up. |
| Stunned | Player and enemies | Prevents moving and acting briefly. |
| Burning | Player and enemies | Applies damage over time. |
| Slowed | Player and enemies | Reduces movement and/or action speed. |
| Vulnerable | Mainly enemies | Increases received damage for a concrete window. |
| Exposed | Specific enemies only | Result of breaking armor, guard, concentration, shell, or another special defense. |

### Control rules

- **Interrupted** cancels current action. It can cut attacks, reloads, consumables before commit, or abilities before execution.
- **Pushed** displaces the target. If force exceeds a threshold, it may also interrupt.
- **Knocked down** is reserved for clear hits: heavy attacks, traps, charges, or boss actions. It should not come from small normal attacks.
- **Stunned** must be short and legible when affecting the player.
- **Burning** adds pressure through periodic damage without blocking control.
- **Slowed** can represent mud, nets, injuries, difficult terrain, or other physical effects.
- **Vulnerable** comes from a visible condition and should not stack with multiple simultaneous damage windows.
- **Exposed** is the internal state for enemies whose special defense has been broken. It may open weak points, apply vulnerability, cancel patterns, or temporarily change affinity profile.

Same states do not stack infinitely. Reapplying refreshes duration or increases accumulation up to a balance cap. Interrupted, Pushed, Knocked down, and Stunned are control states and take priority over numeric states.

### Initial state values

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

Against the player, control-loss states must be shorter and readable. Against enemies, they can last longer to reward execution. Bosses and elites may reduce hard-control duration and use their own exposure windows.

## Damage calculation

The calculation uses one observable sequence:

```text
Raw damage =
Weapon power
× action coefficient
× attribute scaling
× build modifiers

Final damage =
Raw damage
× defense factor
× type affinity
× critical or weak point
```

Rules:

- Each action scales with one or two configurable attributes.
- Percentage modifiers in the same group add before multiplying.
- Defense uses a diminishing curve, not direct subtraction:

```text
Defense factor = K / (K + Defense)
```

- `K = 100` as initial prototype value.
- Defense `0` receives `100%` damage.
- Defense `50` receives approximately `66.7%`.
- Defense `100` receives `50%`.
- Defense `200` receives approximately `33.3%`.
- UI shows the effective reduction from defense.
- After defense, affinity `×1.25`, `×1.00`, or `×0.75` is applied.
- A hit can apply at most one critical multiplier.
- Valid damage has minimum result of 1.
- Internal calculation uses decimals.
- Displayed damage rounds to nearest integer.
- Periodic damage also applies minimum `1` if the effect activates.
- The system preserves detail of each stage for debugging and feedback.

Concrete coefficients per weapon, action, and ability remain balance parameters.

## Criticals and weak points

### Random critical

- Critical chance is a build-modifiable stat.
- Base critical multiplier is `×1.50`.
- Initial critical chance cap is `50%`.
- Initial maximum critical damage is `×2.00`.

### Weak point

A weak point is a concrete enemy zone with an identifiable collider that guarantees a critical on valid hit.

It can be:

- **Permanent:** always available, such as a creature head.
- **Temporary:** appears after exposing a special defense, breaking armor, or interrupting an action.
- **Conditional:** requires an angle, state, or attack class.

Examples: head, exposed abdomen, joint, construct crack, or core revealed during a phase.

Random critical and weak point do not stack. If both trigger, the hit applies the critical multiplier once.

### Communication

- Geometry, material, or animation visually communicates the zone.
- Reticle changes subtly when aiming at a valid weak point.
- Confirmed hit uses differentiated VFX, sound, and damage presentation.
- Bestiary records discovered weak points.
- Accessibility option may highlight known weak points.
- No permanent floating icons by default.

## Bestiary and discovery

- The player does not know all affinities from the start.
- Combat shows immediate feedback with `Effective`, `Resisted`, or normal damage without special message.
- Bestiary records information through repeated evidence.
- It can record weakness, resistance, discovered weak points, effective states, and known drops.
- Bosses may reveal information by phases.
- It is consulted outside combat or from pause.
- Initially it shows categories, not exact internal numbers.
- Advanced information may be unlocked later.

### Back attacks

- A normal hit from behind does not automatically get bonus damage.
- Back attack is a contextual action against an unaware, stunned, or exposed target.
- Bosses may prevent contextual executions but can keep weak points.
- Conditions, animations, and damage of each execution belong to its action definition.

## Quick consumables

- There is no free healing flask: healing uses carried consumables.
- There are 5 quick-access slots linked to backpack items.
- Assigning an item does not duplicate or remove it from inventory.
- The player can cycle selection and use the active consumable without opening backpack.
- Use plays an action with an application point inside its animation.
- If interrupted before application point, item is not consumed and no effect applies.
- An animation event requests the commit; it does not directly mutate inventory.
- Commit is idempotent to prevent double consumption.
- After commit, vulnerable recovery may exist.
- Movement, dodge, and cancellation during use are configured per consumable.

## Confirmed controls

### Keyboard and mouse

| Action | Control |
| --- | --- |
| Movement | `W/A/S/D` |
| Camera | Mouse |
| Primary attack | Left click |
| Secondary/aim | Right click |
| Lock-on | Middle click |
| Sprint | `Shift` |
| Jump | `Space` |
| Dodge | `Ctrl` or rebindable side mouse button |
| Abilities 1–3 | `Q`, `E`, `C` |
| Interact | `F` |
| Reload, if applicable | `R` |
| Switch weapon | Mouse wheel |
| Cycle quick consumable | `Z` |
| Use quick consumable | `X` |
| Inventory, equipment, build | `I` |
| Map/level information | `M`, if implemented |
| Pause | `Esc` |
| Player information | `Tab`, reserved for future multiplayer |

### Xbox gamepad

| Action | Control |
| --- | --- |
| Movement | Left stick |
| Camera | Right stick |
| Primary attack | `RT` |
| Secondary/aim | `LT` |
| Lock-on | Press right stick |
| Sprint | Press left stick |
| Jump | `A` |
| Dodge | `B` |
| Abilities 1–3 | `LB + A/B/X` |
| Interact | `Y` |
| Reload, if applicable | `X` |
| Switch weapon | D-pad right |
| Cycle quick consumable | D-pad down |
| Use quick consumable | `RB` |
| Inventory, equipment, build | `View` |
| Pause | `Menu` |

Modified combinations do not execute the unmodified action: for example, `LB + B` activates an ability and `B` alone dodges.

### Control rebinding

- All controls are rebindable.
- Initial presets: keyboard/mouse, Xbox gamepad, and accessibility/simple.
- If an input is already used, the system warns.
- Player may replace previous bind or cancel.
- Duplicate binds are allowed only if they do not share context.
- Valid example: `X` for consumable use and `LB + X` for gamepad ability.
- Invalid example: `X` for consumable use and reload in the same context.
- Critical actions cannot be unassigned: movement, camera, primary attack, dodge, interact, pause.
- Restore default values is required.
- UI prompts must update according to active input.

## Open

- Concrete coefficients per weapon, action, ability, and enemy.
- Final values after playtesting for stamina, energy, cooldowns, invulnerability, states, defense, and criticals.
- Exact attribute scaling curves.
- Final catalog of abilities, weapons, ammunition, applied states, and temporary upgrades.
- Detailed ammunition crafting and material costs.
- Advanced unlockable bestiary information rules.
