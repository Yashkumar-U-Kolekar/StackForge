# SpecFlow Feature — Tasks (48-hour hackathon)

This document lists focused, dependency-ordered tasks to deliver a demo-first path: UI + `/implement` endpoint + prebaked mapping + demo preset.

Phases: Setup → Frontend → Backend → Integration → Demo

Notes: all created files live under `specs/001-specflow` or project root as indicated.

## Phase 1 — Setup

- [ ] T001 Setup minimal project environment and docs — `specs/001-specflow/setup.md`
  - Description: Create a short setup guide and `requirements.txt` for a minimal Python/Flask demo. Include run commands and ports.
  - Dependencies: 
  - Est. effort: 1.5h
  - Acceptance criteria: `requirements.txt` and `specs/001-specflow/setup.md` exist and list commands to launch the server and open UI.
  - Owner: @owner

- [ ] T002 Create project skeleton and run script — `src/server.py`, `run_demo.ps1`
  - Description: Add `src/server.py` (Flask app stub), `run_demo.ps1` to start the server on port 5000, and a `requirements.txt` entry for Flask.
  - Dependencies: T001
  - Est. effort: 1.5h
  - Acceptance criteria: `src/server.py` starts without errors and responds 404 on root when run via `run_demo.ps1`.
  - Owner: @owner

## Phase 2 — Frontend (demo-first path prioritized)

- [ ] T003 Create demo UI page — `specs/001-specflow/demo_ui.html`
  - Description: Minimal single-page UI with an input area, a "Run" button, and results area. Use fetch() to POST to `/implement` (CORS allowed by server) or same-origin.
  - Dependencies: T002
  - Est. effort: 2h
  - Acceptance criteria: Opening `specs/001-specflow/demo_ui.html` in a browser shows input, button, and can call the endpoint (when server running).
  - Owner: @owner

- [ ] T004 Add prebaked mapping and demo preset — `specs/001-specflow/mapping.json`, `specs/001-specflow/demo_preset.json`
  - Description: Create a small mapping JSON file used by the backend (example field mappings) and a demo input JSON preset to drive the demo UI.
  - Dependencies: T003
  - Est. effort: 1h
  - Acceptance criteria: Files exist and are valid JSON; `demo_preset.json` can be loaded by UI to populate input.
  - Owner: @owner

## Phase 3 — Backend (implement demo endpoint)

- [ ] T005 Implement `/implement` POST endpoint — `src/server.py` (update)
  - Description: Add a POST `/implement` endpoint that accepts JSON, applies the prebaked mapping, and returns transformed JSON. For hackathon deliverable, mapping is file-driven (mapping.json) and deterministic.
  - Dependencies: T002, T004
  - Est. effort: 3h
  - Acceptance criteria: Posting `demo_preset.json` to `/implement` returns the expected mapped output (document sample mapping in `specs/001-specflow/mapping.json`).
  - Owner: @owner

- [ ] T006 Add mapping loader and simple validation — `src/mapping_loader.py`
  - Description: Implement a tiny helper that loads `specs/001-specflow/mapping.json` at startup or on-call and validates required keys; surface clear error messages on load failure.
  - Dependencies: T004, T005
  - Est. effort: 1.5h
  - Acceptance criteria: Server logs mapping load success; invalid JSON produces a clear 5xx error on endpoint call.
  - Owner: @owner

- [ ] T007 Add CORS and basic logging to server — `src/server.py` (update)
  - Description: Enable simple CORS (for local demo UI) and add request/response logging to help demo visibility.
  - Dependencies: T002, T005
  - Est. effort: 0.5h
  - Acceptance criteria: Browser can call `/implement` from the UI; logs show incoming request and outgoing response summary.
  - Owner: @owner

## Phase 4 — Integration

- [ ] T008 Wire UI to backend and load demo preset — `specs/001-specflow/demo_ui.html` (update)
  - Description: Update the demo UI so the "Run" button sends the `demo_preset.json` (or UI inputs) to `/implement` and displays the mapped result. Add a "Load demo" button to populate the UI from the preset file.
  - Dependencies: T003, T004, T005, T007
  - Est. effort: 1.5h
  - Acceptance criteria: Clicking "Load demo" populates inputs; clicking "Run" shows the transformed output from `/implement` in the results area.
  - Owner: @owner

- [ ] T009 Add a smoke test script for the demo flow — `specs/001-specflow/smoke_test.py`
  - Description: A tiny script that POSTs `demo_preset.json` to `/implement`, asserts status 200, and checks a small expected key/value to validate mapping pipeline.
  - Dependencies: T005, T006
  - Est. effort: 1h
  - Acceptance criteria: `python specs/001-specflow/smoke_test.py` exits 0 when server is running and mapping works.
  - Owner: @owner

## Phase 5 — Demo & polish

- [ ] T010 Create demo runbook and presenter notes — `specs/001-specflow/demo_run.md`
  - Description: Step-by-step commands to run the server, open UI, load demo preset, and expected talking points. Include exact commands for Windows PowerShell (`run_demo.ps1`) and a few curl examples.
  - Dependencies: T002, T003, T005, T008
  - Est. effort: 1h
  - Acceptance criteria: Following `demo_run.md` reproduces the demo on a fresh machine with the repo checked out and dependencies installed.
  - Owner: @owner

- [ ] T011 Prepare demo verification curl/snippet set — `specs/001-specflow/demo_snippets.md`
  - Description: A short file with curl commands and expected JSON snippets to quickly validate the endpoint during the demo (use `demo_preset.json`).
  - Dependencies: T005, T009
  - Est. effort: 0.5h
  - Acceptance criteria: All curl examples in the file succeed against a running server and match expected outputs.
  - Owner: @owner

---

## Summary & ordering

- Demo-first critical path (minimal deliverable): T001 → T002 → T003 → T004 → T005 → T008 → T010
- Full flow to verify/demo: add T006, T007, T009, T011

Estimated total effort (core demo path): ~10.5h
Estimated total effort (all tasks): ~13.5h

If you want, I can now implement the skeleton files for the critical demo path (T001–T005, T008) and run the smoke test.
