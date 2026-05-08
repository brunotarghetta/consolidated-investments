# Implementation Plan: Consolidación de inversiones en tabla

**Branch**: `[001-investment-table]` | **Date**: 2026-05-08 | **Spec**: [specs/001-investment-table/spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-investment-table/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

Construir una vista principal que muestre una tabla de inversiones con conversión a pesos, símbolos de moneda claros y reglas de estado vacío, usando React + Vite con Tailwind y tokens de color estilo VS Code.

## Technical Context

<!--
  ACTION REQUIRED: Replace the content in this section with the technical details
  for the project. The structure here is presented in advisory capacity to guide
  the iteration process.
-->

**Language/Version**: JavaScript (ES2022) + React 18 + Vite 5  
**Primary Dependencies**: React, Vite, Tailwind CSS (con tokens de color estilo VS Code)  
**Storage**: N/A (datos en memoria para el MVP)  
**Testing**: Vitest + React Testing Library (a definir si se agregan tests en esta fase)  
**Target Platform**: Navegadores modernos (Chrome, Edge, Firefox, Safari)  
**Project Type**: Web app (SPA)  
**Performance Goals**: Render < 1s con hasta 100 filas  
**Constraints**: UX responsiva, dependencias mínimas, mostrar N/A cuando no hay tasa  
**Scale/Scope**: Una vista principal con tabla de inversiones

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- Código limpio y legible: **PASS** (componentes simples y reutilizables)
- Simplicidad primero: **PASS** (MVP con tabla y conversión fija)
- UX responsiva y accesible: **PASS** (layout móvil + desktop)
- Dependencias mínimas: **PASS** (React/Vite/Tailwind únicamente)
- Consistencia visual: **PASS** (Tailwind + tokens VS Code)

## Project Structure

### Documentation (this feature)

```text
specs/[###-feature]/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)
<!--
  ACTION REQUIRED: Replace the placeholder tree below with the concrete layout
  for this feature. Delete unused options and expand the chosen structure with
  real paths (e.g., apps/admin, packages/something). The delivered plan must
  not include Option labels.
-->

```text
app/
├── public/
├── src/
│   ├── assets/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

**Structure Decision**: SPA en `app/` con React + Vite; sin backend ni carpeta `tests/` por ahora.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| [e.g., 4th project] | [current need] | [why 3 projects insufficient] |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient] |

## Phase Plan

### Phase 0: Research
- Definir tokens de color estilo VS Code aplicables en Tailwind.
- Confirmar formato de moneda y reglas de conversión.

### Phase 1: Design & Contracts
- Modelar la entidad Inversión y reglas de conversión.
- Especificar contrato UI para tabla y estado vacío.
- Documentar quickstart para ejecutar la app.
