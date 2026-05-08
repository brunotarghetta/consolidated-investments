---

description: "Task list for Consolidación de inversiones en tabla"
---

# Tasks: Consolidación de inversiones en tabla

**Input**: Design documents from `/specs/001-investment-table/`
**Prerequisites**: plan.md (required), spec.md (required), research.md, data-model.md, contracts/

**Tests**: No tests requested en la especificación.

**Organization**: Tasks grouped by user story for independent delivery.

## Format: `[ID] [P?] [Story] Description`

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and base styling

- [x] T001 Configure Tailwind + tokens estilo VS Code en `app/tailwind.config.js`
- [x] T002 [P] Add Tailwind base layers and CSS variables in `app/src/index.css`
- [x] T003 [P] Clean up default styles for Vite template in `app/src/App.css`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Shared data and utilities for all stories

- [x] T004 Create currency constants and exchange rates in `app/src/constants/currency.js`
- [x] T005 [P] Create formatting helpers for moneda y números in `app/src/utils/formatters.js`
- [x] T006 [P] Implement 2-decimal formatting for valores en pesos in `app/src/utils/formatters.js`
- [x] T007 [P] Define sample investments dataset in `app/src/data/investments.js`

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Ver consolidación en tabla (Priority: P1) 🎯 MVP

**Goal**: Mostrar la tabla con todas las inversiones y columnas requeridas

**Independent Test**: Abrir la app y ver una tabla con filas y columnas esperadas

### Implementation for User Story 1

- [x] T008 [P] [US1] Create InvestmentTable component skeleton in `app/src/components/InvestmentTable.jsx`
- [x] T009 [US1] Render table columns and rows in `app/src/components/InvestmentTable.jsx`
- [x] T010 [US1] Add empty state message logic in `app/src/components/InvestmentTable.jsx`
- [x] T011 [US1] Wire InvestmentTable into main layout in `app/src/App.jsx`
- [x] T012 [US1] Apply responsive table layout with Tailwind classes in `app/src/components/InvestmentTable.jsx`

**Checkpoint**: User Story 1 functional and independently testable

---

## Phase 4: User Story 2 - Conversión de moneda (Priority: P2)

**Goal**: Convertir inversiones USD a ARS y mostrar N/A si falta tasa

**Independent Test**: Ver que USD se multiplica por 1400 y EUR muestra N/A

### Implementation for User Story 2

- [x] T013 [US2] Implement conversion logic using exchange rates in `app/src/utils/formatters.js`
- [x] T014 [US2] Compute and render valor en pesos in `app/src/components/InvestmentTable.jsx`
- [x] T015 [US2] Add N/A fallback for missing rates in `app/src/components/InvestmentTable.jsx`

**Checkpoint**: User Story 2 functional and independently testable

---

## Phase 5: User Story 3 - Claridad de moneda y símbolo (Priority: P3)

**Goal**: Mostrar símbolos de moneda claros (ARS $, USD US$, EUR €)

**Independent Test**: Cada fila muestra el símbolo correcto de moneda

### Implementation for User Story 3

- [x] T016 [US3] Add currency symbol mapping in `app/src/constants/currency.js`
- [x] T017 [US3] Render currency symbol in table currency column in `app/src/components/InvestmentTable.jsx`

**Checkpoint**: All user stories functional and independently testable

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Docs and consistency

- [x] T018 [P] Manual performance check: render 100 rows <1s (SC-004) and note result in `specs/001-investment-table/quickstart.md`
- [x] T019 [P] Verify quickstart steps and update if needed in `specs/001-investment-table/quickstart.md`
- [x] T020 [P] Review accessibility (contrast, focus states) in `app/src/App.jsx`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies
- **Foundational (Phase 2)**: Depends on Setup
- **User Stories (Phase 3+)**: Depend on Foundational
- **Polish (Phase 6)**: Depends on all desired user stories

### User Story Dependencies

- **US1**: Starts after Foundational
- **US2**: Starts after Foundational
- **US3**: Starts after Foundational

### Parallel Opportunities

- T002, T003 can run in parallel
- T004, T005, T006 can run in parallel
- T008 and T012 can run in parallel after T004-T007

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1
2. Complete Phase 2
3. Complete Phase 3 (US1)
4. Validate MVP

### Incremental Delivery

1. Add US2 conversion logic
2. Add US3 currency symbols
3. Finish Polish phase
