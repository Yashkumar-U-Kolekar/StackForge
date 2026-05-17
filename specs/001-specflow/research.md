# Research: Tech Choices & Demo Strategy

## Decision: Frontend framework
- Chosen: React + React Flow.
- Rationale: ReactFlow provides a lightweight node graph UI with minimal code; React + Vite is fast to scaffold during a hackathon.
- Alternatives considered: Pure SVG/Canvas (more work), Svelte (less familiar), plain HTML inputs (loses visual demo impact).

## Decision: Bundler
- Chosen: Vite for fast dev server and small configuration.

## Decision: Backend
- Chosen: Express.js with a single `POST /implement` endpoint returning pre-baked Python code.
- Rationale: Minimal server surface area and easy local dev.

## Decision: Generation mode
- Chosen: Pre-baked mapping keyed by a normalized fingerprint of Feature+Constraint. Live IBM Bob calls are optional and operator-enabled only.

## Preset strategy
- Provide a small set of demo presets (Feature+Constraint pairs) saved in `prebaked.json` to ensure repeatable outputs during presentations.

## Fallback behavior
- If a requested fingerprint is not found, return a clear message and a representative fallback implementation from `prebaked.json`.
