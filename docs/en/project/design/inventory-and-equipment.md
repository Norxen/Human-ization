# Inventory and equipment

[Index](../README.md) · [Consolidated design](design-status.md) · [Decisions](../decisions/decision-log.md) · [Inventory and drops diagram](../diagrams/inventory-and-drops.puml) · [Spanish version](../../../es/proyecto/diseno/inventario-y-equipamiento.md)

**Status:** initial specification. Structural rules are confirmed; concrete costs, catalogs, and balance remain pending prototype.

## Principles

- Inventory must create risk/reward decisions without using a weight system.
- Backpack has a real slot limit.
- Equipped gear does not occupy backpack.
- Key, mission, or story objects are outside the backpack system.
- The floor can be used as a temporary buffer, but not as infinite storage.
- Gems and sockets increase power by putting more value at risk during the run.

## Object classification

| Category | Uses backpack | Can be dropped | At risk during run | Notes |
| --- | ---: | ---: | ---: | --- |
| Equipped weapon | No | Not directly | Yes | Lost if the run outcome says so. |
| Unequipped weapon | Yes | Yes | Yes | Uses 1 slot. |
| Equipped armor | No | Not directly | Yes | Head, torso, legs. |
| Unequipped armor | Yes | Yes | Yes | Uses 1 slot per piece. |
| Installed gem | No | Not directly | Yes | Tied to the item where installed. |
| Loose gem | Yes | Yes | Yes | Can stack if generic. |
| Consumable | Yes | Yes | Yes | Can be assigned to quick access. |
| Ammunition | Yes | Yes | Yes | Stacks and may be crafted or partially recovered. |
| Material | Yes | Yes | Yes | Stacks and can be deposited at checkpoints. |
| Normal currency | No | Not manually | Yes | Carried and deposited, but does not use a slot. |
| Key/mission/story item | No | No | Depends on mission | Controlled by mission system. |

## Backpack

- Backpack uses slots, not weight.
- Weapons, armor pieces, loose gems, consumables, ammunition, and materials occupy backpack.
- Equipped gear does not occupy backpack.
- Installed gems do not occupy backpack because they are associated with their weapon or piece.
- Normal currency does not occupy a slot, though it remains carried and at risk.
- Key, mission, or story items do not occupy backpack and cannot be dropped, destroyed, sold, or deposited as materials.

Initial capacity proposal:

- Base backpack: `20 slots`.
- Possible permanent expansions: `+4 slots`.
- Proposed initial maximum: `32 slots`.

Capacity values may be adjusted after prototype, but the existence of a real slot limit is confirmed.

## Stacks

| Category | Initial stack size |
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

If a stackable object fits fully or partially into an existing stack, what fits is added. If any quantity remains, it needs another stack or remains pending loot.

## Pickup with full backpack

When the player tries to pick up an object:

1. If it is key/mission/story, it enters mission inventory and does not use backpack.
2. If it is normal currency, it is added to carried resources and does not use backpack.
3. If it is stackable and fits in an existing stack, it is added fully or partially.
4. If it needs a new slot and there is space, it is picked up.
5. If there is no space, a backpack-full warning appears.

With full backpack, the player can:

- equip an item;
- consume an item;
- drop an item;
- destroy/abandon an item;
- cancel and leave the loot on the floor or in the container.

Loot does not disappear automatically because it was not picked up. If the player advances to the next level without collecting it, it is lost.

## Dropped objects

- The player can drop normal objects during a run.
- The limit is measured by dropped slots, not internal unit count.
- One ammunition stack counts as 1 dropped slot.
- One consumable stack counts as 1 dropped slot.
- One weapon counts as 1 dropped slot.
- One armor piece counts as 1 dropped slot.
- One material stack counts as 1 dropped slot.
- One gem or gem stack counts as 1 dropped slot.

Technical limit:

- Maximum `100 dropped slots` per active level.
- If exceeded, drops work as FIFO queue.
- When a new drop exceeds `100`, the oldest drop in the level is automatically deleted.
- The purpose is to prevent GameObject overload and floor-as-infinite-storage abuse.

Persistence:

- When advancing level, unrecovered dropped objects are lost.
- On death or abandon, unrecovered dropped objects are lost.
- In `Save and exit`, active-level drops must be saved inside expedition state.

The complete flow is in [Inventory and drops](../diagrams/inventory-and-drops.puml).

## Equipment rarity

Initial rarities:

| Rarity | Use |
| --- | --- |
| Common | Base or frequent equipment, low socket potential. |
| Improved | Better version with better stats or moderate potential. |
| Rare | More specific bonus, usually has sockets or better maximum. |
| Unique | Manually designed piece, may break normal tendencies. |

Rarity does not impose a rigid socket table. It works as a generation tendency and a signal of potential.

## Sockets

Sockets are an individual property of the object, not its role.

This means:

- a head piece does not always have fewer sockets than a torso;
- a concrete piece may have more potential if design justifies it;
- weapons and armor can have sockets;
- unique objects can have special manual configurations.

Each socket-capable weapon or piece defines a profile equivalent to:

```text
SocketProfile
- initialSockets
- maxSockets
- currentSockets
- allowsGems
- addSocketCost
- removeGemCost
- allowedCategories optional
```

The first version does not use socket colors or strict compatibility by type, unless a unique item explicitly justifies it.

### Sockets and rarity

Rarity influences as a tendency:

| Rarity | Socket tendency |
| --- | --- |
| Common | 0 initial sockets, low maximum. |
| Improved | May bring 1 socket or good potential. |
| Rare | Usually brings a socket and better maximum. |
| Unique | Manual configuration, can break normal rules. |

Authoring examples:

| Object | Rarity | Initial sockets | Maximum |
| --- | --- | ---: | ---: |
| Bone Mask | Common | 0 | 1 |
| Ritual Mask | Rare | 1 | 2 |
| First Hunter's Helm | Unique | 2 | 3 |
| Light Runner Hide | Improved | 1 | 1 |
| Aurochs Cuirass | Rare | 1 | 3 |
| Sinew Greaves | Rare | 1 | 2 |
| Flint Axe | Common | 0 | 1 |
| Ceremonial Spear | Unique | 2 | 3 |

As a first-version balance criterion, a normal build should be around `3–5 equipped sockets`, while a highly optimized build should be around `6–8 sockets`. This is not a rigid visible limit, but an internal design budget.

## Adding sockets

- Sockets can be added to a weapon or piece if it has not reached its maximum.
- Only in hub or checkpoint.
- Not during combat or normal exploration.
- Adding sockets costs currency and/or materials.
- Cost is progressive and depends on object, rarity, added socket, and content level/depth.
- If the object is lost, added sockets are lost.

This allows investing in a good item even if it did not drop with all its sockets.

## Gems

Gems are high-value, high-risk resources.

Possible states:

| State | Risk | Use |
| --- | --- | --- |
| Deposited in hub/checkpoint | Safe | Permanent resource for future builds. |
| In backpack during run | At risk | Can be installed, carried, or deposited. |
| Installed in weapon or armor | High risk | Grants immediate power, tied to the item. |
| Lost by death/abandon | Disappears according to run rules | Risk punishment. |

Rules:

- Inserting a gem has low cost or may be free.
- Removing a gem has a cost.
- Inserting/removing gems is only allowed in hub or checkpoint.
- Gems cannot be changed during combat or normal exploration.
- Removing a gem does not destroy it.
- If an item with an installed gem is lost, both item and gem are lost.
- Deposited gems are safe.
- Gems found during a run are temporary until deposited or extracted.

The core decision:

```text
use the gem now for power
vs.
try to reach a checkpoint to secure it
```

## Risk and reward

The player must decide what to do with a valuable gem or piece:

- keep it until checkpoint to secure it;
- install it now to survive better;
- keep it in backpack while waiting for a better piece;
- invest materials into adding sockets;
- continue the run while risking item, sockets, and gems;
- extract to convert that value into safe progress.

More immediate power means more carried value and therefore more risk.

## Checkpoint as decision station

At checkpoint the player can:

- deposit materials, currency, and loose gems;
- freely rebuild the 3 active abilities;
- change equipment;
- manage backpack;
- insert gems;
- remove gems by paying cost;
- add sockets by paying cost;
- craft ammunition or consumables if available;
- continue the run while risking what is carried;
- extract to hub and secure what is carried.

## Open

- Concrete costs for adding sockets and removing gems.
- Initial gem catalog.
- Concrete effects for each gem type/quality.
- Rarity and socket generation rules by depth.
- Final backpack capacity after playtesting.
- Exact UI for comparison, sorting, filters, and quick actions.
- Detailed crafting of ammunition, consumables, and upgrades.
