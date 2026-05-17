# Implementation Plan: SpecFlow (Visual Micro-Spec)

**Feature**: SpecFlow (specs/001-specflow/spec.md)
**Branch**: 002-specflow

## Technical Context

- Frontend: Single-page React application using `reactflow` for a fixed 3-node graph.
- Bundler: Vite.
- Backend: Lightweight Express.js server exposing `POST /implement`.
- Generation mode: Pre-baked Python implementations served from a hardcoded JSON map; live IBM Bob calls optional and operator-enabled.
- Project layout: flat, minimal assets, no authentication, no persistence.

## Constitution Check

- Principle: Ruthless scope control — satisfied (single fixed graph, minimal UI).
- Principle: Pre-baked over live — satisfied (default pre-baked outputs).
- Principle: Zero polish budget — satisfied (default styling and minimal UI).
- Principle: IBM Bob as the engine — partially satisfied (design integrates Bob optionally; demo prioritizes pre-baked deterministic outputs that showcase repo-aware results).
- Principle: Demo-first architecture — satisfied (plan and quickstart focus on reliable demo path).

## Gates

- Gate 1 (Demo viability): The app must produce a demonstrable, repeatable output referencing a repo symbol (e.g., `get_db_connection`) using the pre-baked mapping.
- Gate 2 (Timebox): Implementation limited to demo-critical paths: UI, server endpoint, and pre-baked outputs. Extra features blocked.

---

## Phase 0: Research (deliverable: `research.md`)

Tasks:
- Document rationale for tech choices and alternatives.
- Identify how to structure the pre-baked mapping for concise lookup by Feature+Constraint.
- Decide demo presets and fallback behavior.

Deliverable: `research.md` (created alongside this plan).

---

## Phase 1: Design & Contracts

Prerequisite: `research.md` complete.

1. Create `data-model.md` describing the small data model: `FeatureInput`, `ConstraintInput`, `GeneratedCode` (pre-baked mapping).
2. Define API contract for `POST /implement` under `contracts/implement.post.md` (request/response schema + examples).
3. Create `quickstart.md` describing how to run the app locally and run the demo script.
4. Implement frontend minimal app (React + ReactFlow) with the fixed graph and `Generate` button wired to `/implement`.
5. Implement backend `server.js` with `POST /implement` that returns pre-baked Python code from a JSON map.

Deliverables: `data-model.md`, `contracts/implement.post.md`, `quickstart.md`, frontend and backend source files.

---

## Phase 2: Implementation Plan (tasks)

1. Initialize `package.json` and install minimal dependencies: `react`, `react-dom`, `reactflow`, `vite`, `express`, `concurrently` (optional).
2. Add frontend `src/main.jsx`, `src/App.jsx`, `index.html` implementing the fixed graph with three nodes and a `Generate` button.
3. Add backend `server.js` with `POST /implement` and `prebaked.json` mapping keys to Python code.
4. Wire CORS for local dev and setup `npm` scripts: `dev` (concurrently start server and Vite), `start` (production server + built assets), `build`.
5. Add demo presets file `prebaked.json` with at least one example referencing `get_db_connection`.
6. Manual smoke test: run dev, open app, use preset feature+constraint, verify output contains expected repo symbol.

---

## Post-Plan: Update agent context

Update `.github/copilot-instructions.md` so the SPECKIT markers point to this plan file for additional context.

---

**IMPL_PLAN path**: specs/001-specflow/plan.md
# Implementation Plan: [FEATURE]

**Branch**: `[###-feature-name]` | **Date**: [DATE] | **Spec**: [link]

**Input**: Feature specification from `/specs/[###-feature-name]/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

[Extract from feature spec: primary requirement + technical approach from research]

## Technical Context

<!--
  ACTION REQUIRED: Replace the content in this section with the technical details
  for the project. The structure here is presented in advisory capacity to guide
  the iteration process.
-->

**Language/Version**: [e.g., Python 3.11, Swift 5.9, Rust 1.75 or NEEDS CLARIFICATION]

**Primary Dependencies**: [e.g., FastAPI, UIKit, LLVM or NEEDS CLARIFICATION]

**Storage**: [if applicable, e.g., PostgreSQL, CoreData, files or N/A]

**Testing**: [e.g., pytest, XCTest, cargo test or NEEDS CLARIFICATION]

**Target Platform**: [e.g., Linux server, iOS 15+, WASM or NEEDS CLARIFICATION]

**Project Type**: [e.g., library/cli/web-service/mobile-app/compiler/desktop-app or NEEDS CLARIFICATION]

**Performance Goals**: [domain-specific, e.g., 1000 req/s, 10k lines/sec, 60 fps or NEEDS CLARIFICATION]

**Constraints**: [domain-specific, e.g., <200ms p95, <100MB memory, offline-capable or NEEDS CLARIFICATION]

**Scale/Scope**: [domain-specific, e.g., 10k users, 1M LOC, 50 screens or NEEDS CLARIFICATION]

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

[Gates determined based on constitution file]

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
# [REMOVE IF UNUSED] Option 1: Single project (DEFAULT)
src/
├── models/
├── services/
├── cli/
└── lib/

tests/
├── contract/
├── integration/
└── unit/

# [REMOVE IF UNUSED] Option 2: Web application (when "frontend" + "backend" detected)
backend/
├── src/
│   ├── models/
│   ├── services/
│   └── api/
└── tests/

frontend/
├── src/
│   ├── components/
│   ├── pages/
│   └── services/
└── tests/

# [REMOVE IF UNUSED] Option 3: Mobile + API (when "iOS/Android" detected)
api/
└── [same as backend above]

ios/ or android/
└── [platform-specific structure: feature modules, UI flows, platform tests]
```

**Structure Decision**: [Document the selected structure and reference the real
directories captured above]

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| [e.g., 4th project] | [current need] | [why 3 projects insufficient] |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient] |
