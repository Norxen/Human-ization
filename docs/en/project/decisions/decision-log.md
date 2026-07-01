# Decision log

[Index](../README.md) · [Consolidated design](../design/design-status.md) · [Spanish version](../../../es/proyecto/decisiones/registro.md)

| ID | Decision | Status |
| --- | --- | --- |
| D-001 | First release is single-player; multiplayer and Remote Play Together come later | Confirmed |
| D-002 | Run seed based on local UTC timestamp and stored with generator version | Confirmed |
| D-003 | In-run save only through one-use `Save and exit` | Confirmed |
| D-004 | Checkpoint unlocks automatically, partial deposit chosen by player | Confirmed |
| D-005 | Abandon outside checkpoint loses everything carried | Confirmed |
| D-006 | Death retains 3% of materials and currency per floor since checkpoint | Confirmed |
| D-007 | Experience: 100% at checkpoint, 30% on death/abandon, 0% on unexpected close | Confirmed |
| D-008 | Automatic growth plus transparent specialization, reassignable at cost | Confirmed |
| D-009 | Five attributes: Vitality, Strength, Dexterity, Endurance, Focus | Confirmed |
| D-010 | Two weapons, three active abilities, armor in three pieces | Confirmed |
| D-011 | Slot-based limited inventory without weight | Confirmed |
| D-012 | Stamina exclusive to dodge; shared energy for abilities | Confirmed |
| D-013 | Soft melee targeting, ranged aiming, optional hard lock-on | Confirmed |
| D-014 | Four special families distributed without consecutive repetition | Confirmed |
| D-015 | Two mid-bosses and one unique final boss | Confirmed |
| D-016 | `Q/E/C` for abilities, `F` for interaction, `R` for optional reload | Confirmed |
| D-017 | D-pad right/mouse wheel for weapons; `Tab` reserved for future multiplayer info | Confirmed |
| D-018 | Ranged weapons with carried stackable ammunition and weapon-defined reload/preparation | Confirmed |
| D-019 | Five quick slots; D-pad down/`Z` select and `RB`/`X` use | Confirmed |
| D-020 | Consumables removed through idempotent commit at animation timing | Confirmed |
| D-021 | Dodge invulnerability only applies to sources marked as dodgeable | Confirmed |
| D-022 | Main/secondary click or triggers; middle click/R3 for lock-on | Confirmed |
| D-023 | Configurable gamepad aim assist, disabled for mouse | Confirmed |
| D-024 | Dodge relative to camera or lock-on; passes through enemies and collides with statics | Confirmed |
| D-025 | Attack movement through motor data and windows, without raw root motion | Confirmed |
| D-026 | Timed hitboxes, one hit per action/target, continuous projectile detection | Confirmed |
| D-027 | Cut, impact, pierce, fire with individual affinities and replacing mechanical profile | Confirmed |
| D-028 | Damage through power, action, attributes, build; defense via `K / (K + Defense)` | Confirmed |
| D-029 | Base critical ×1.50; weak point guarantees critical without stacking | Confirmed |
| D-030 | Permanent, temporary, or conditional weak points with feedback and accessibility | Confirmed |
| D-031 | Contextual back attack; normal hits from behind do not grant bonus | Confirmed |
| D-032 | Player has no posture bar; interruptions resolve as concrete states/effects | Confirmed |
| D-033 | Base states: Interrupted, Pushed, Knocked down, Stunned, Burning, Slowed, Vulnerable, Exposed | Confirmed |
| D-034 | Derived stats grouped into survivability, resources, damage, and control | Confirmed |
| D-035 | Base stamina 100, dodge cost 35, delay 0.6 s, regeneration 30/s | Confirmed |
| D-036 | Base energy 100, passive regeneration 5/s, abilities by light/medium/strong cost/cooldown | Confirmed |
| D-037 | Base dodge 0.65 s with invulnerability from 0.08 s to 0.32 s | Confirmed |
| D-038 | Action movement by preparation, impact, recovery; light attacks correct more, heavy attacks commit more | Confirmed |
| D-039 | Initial state values defined as prototype ranges, revisable by playtesting | Confirmed |
| D-040 | Defense with initial K 100, displayed integer rounding, initial crit cap 50%, max crit damage ×2.00 | Confirmed |
| D-041 | In combat only equipped-weapon switching, quick consumables, and pause are allowed | Confirmed |
| D-042 | Initial physical ranged weapons prepare each shot; no modern shooter reload | Confirmed |
| D-043 | Ammunition as stackable resource obtained by loot, environment, rewards, crafting, and partial recovery | Confirmed |
| D-044 | Bestiary with progressive discovery through evidence and `Effective`/`Resisted` feedback | Confirmed |
| D-045 | Rebindable controls with presets, conflict warning, required critical actions, and dynamic prompts | Confirmed |
| D-046 | Ability upgrades during run are temporary; permanent progress unlocks outside run | Confirmed |
| D-047 | Slot backpack: base 20, +4 expansions, proposed initial max 32 | Confirmed |
| D-048 | Key, mission, or story objects do not occupy backpack and cannot be dropped, destroyed, sold, or manually deposited | Confirmed |
| D-049 | Normal dropped objects use a technical limit of 100 slots per active level with FIFO queue | Confirmed |
| D-050 | Initial stack sizes defined for materials, ammunition, consumables, and generic gems | Confirmed |
| D-051 | Normal currency does not occupy backpack slot, is not manually dropped, and remains at risk during run | Confirmed |
| D-052 | Sockets are an individual property of each weapon or piece, not rigidly determined by equipment role | Confirmed |
| D-053 | Rarity influences sockets as a tendency; unique objects may have manual configuration | Confirmed |
| D-054 | Sockets can be added at hub/checkpoint at cost if object has not reached its maximum | Confirmed |
| D-055 | Installed gems are tied to the object; losing the object means losing gems and added sockets | Confirmed |
| D-056 | Gems can only be inserted/removed at hub/checkpoint; removal costs and does not destroy the gem | Confirmed |

When a decision changes, a new entry must indicate which ID it replaces. History is not deleted.
