# Project documentation

[Repository root](../../../README.en.md) · [Spanish version](../../es/proyecto/README.md)

This folder is the English documentation root for Human-ization. The Spanish documentation remains the source currently being discussed; this mirror keeps the same decisions available in English.

## Current state

- [Consolidated design state](design/design-status.md)
- [Combat and controls](design/combat-and-controls.md)
- [Inventory and equipment](design/inventory-and-equipment.md)
- [Initial technical criteria](technical/initial-criteria.md)
- [Next documents](development/next-documents.md)
- [Decision log](decisions/decision-log.md)

## Diagrams

- [Inventory and drops](diagrams/inventory-and-drops.puml)

## General documents

- [Vision and roadmap](vision-and-roadmap.md)
- [Technical architecture](technical-architecture.md)
- [Development milestones](development-milestones.md)

## Planned structure

```text
docs/en/project/
├── README.md
├── vision-and-roadmap.md
├── technical-architecture.md
├── development-milestones.md
├── vision/
├── design/
│   ├── design-status.md
│   ├── combat-and-controls.md
│   ├── inventory-and-equipment.md
│   ├── progression-and-economy.md
│   └── levels-and-objectives.md
├── technical/
│   ├── initial-criteria.md
│   ├── procedural-generation.md
│   ├── persistence.md
│   └── performance.md
├── development/
│   ├── next-documents.md
│   ├── conventions.md
│   └── definition-of-done.md
├── tests/
├── decisions/
│   └── decision-log.md
├── diagrams/
│   └── inventory-and-drops.puml
├── templates/
└── assets/
    └── images/
```

Folders and specifications should be created when they become useful. Empty documents are not maintained, and implementation details that belong next to code should not be duplicated here.

## Conventions

- English content and lowercase routes without spaces.
- GitHub-compatible Markdown and relative links.
- Each specification states its status, confirmed decisions, and open questions.
- Every confirmed decision is added to the [decision log](decisions/decision-log.md).
- Changes that invalidate a previous decision must preserve history and explain the replacement.
