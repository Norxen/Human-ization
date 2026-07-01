# Human-ization

[Spanish version](README.md)

Human-ization is a third-person 3D action roguelike project built with Unity 6 LTS and C#. The player explores procedurally generated natural environments, builds equipment during each expedition, and preserves long-term progress through checkpoints, materials, and unlocks.

## Status

The project is in pre-production. This repository currently contains development documentation; the Unity project has not been created yet.

## First playable release

The first release covers the full **Stone Age**:

- 50 procedurally generated levels.
- Checkpoints at levels 10, 20, 30, 40, and 50.
- Special levels at 9, 19, 29, 39, and 49.
- A specific final challenge at level 50.
- Fast combat with melee weapons, ranged weapons, and abilities.
- Temporary expedition progression plus permanent hub progression.
- Keyboard/mouse and gamepad support on Windows PC.

## Documentation

- [Project documentation root](docs/en/project/README.md): documentation index and consolidated decision state.
- [Vision and roadmap](docs/en/project/vision-and-roadmap.md): concept, scope, content, and development order.
- [Technical architecture](docs/en/project/technical-architecture.md): systems, contracts, data, persistence, procedural generation, and technical requirements.
- [Development milestones](docs/en/project/development-milestones.md): executable checklist, dependencies, and exit criteria.

## Markdown viewer

The project includes a small Angular app in [`viewer`](viewer/) to browse the Spanish and English documentation.

```powershell
cd viewer
npm.cmd install
npm.cmd start
```

Before serving or building, the app automatically syncs `docs/` into its public assets.

Production build:

```powershell
cd viewer
npm.cmd run build
```

## GitHub Pages

The repository includes a workflow at [`.github/workflows/pages.yml`](.github/workflows/pages.yml). To publish:

1. Create the repository on GitHub.
2. Add the remote.
3. Commit and push to `main`.
4. In GitHub, configure Pages with **GitHub Actions** as source.

The workflow builds `viewer` and publishes the viewer with synchronized documentation.

## Project principles

- Prioritize a complete playable loop before replacing placeholder assets.
- Keep content configuration separate from runtime logic.
- Measure performance before introducing complex optimizations.
- Design systems that are testable, reproducible, and extendable to future ages.
- Prepare boundaries compatible with future cooperative modes without implementing networking in the first release.

## Main open decisions

The initial combat and controls specification already contains prototype rules and values. Before becoming final balance, those values must be validated through playtesting. The main open areas are detailed procedural generation, persistence, progression/economy, inventory/equipment content details, levels/objectives, and concrete content catalogs.
