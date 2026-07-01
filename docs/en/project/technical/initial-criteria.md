# Initial technical criteria

[Index](../README.md) · [Consolidated design](../design/design-status.md) · [General architecture](../technical-architecture.md) · [Spanish version](../../../es/proyecto/tecnica/criterios-iniciales.md)

## Authority and connectivity

The first release runs all gameplay locally. Creating, saving, and simulating a run does not depend on remote services.

The future account and purchase backend is a separate boundary. The local profile may query content entitlements, but a service failure must not alter an active run.

## Run identity

Each run stores:

- Local UTC creation timestamp, used as root seed.
- Generator version.
- Age and starting checkpoint.
- Derived sub-seeds for topology, geometry, objectives, specials, encounters, and decoration.

No global mathematical uniqueness is promised. The requirement is to locally reproduce a concrete run from its timestamp and version.

## Persistence

There must be explicit separation between:

- Confirmed permanent profile.
- Active run state.
- One-use suspension created by `Save and exit`.
- Pending liquidation data: experience, currency, materials, and carried equipment.

Extraction, death, and abandon liquidations are distinct transactions and must be tested separately. Resume consumes suspension; a suspension is not a reloadable slot.

## Preparation for future modes

Multiplayer worlds and Remote Play Together are outside the first release. Network layers will not be implemented early. Stable identifiers, separation between rules and presentation, and explicit control of which player originates an action must be preserved.
