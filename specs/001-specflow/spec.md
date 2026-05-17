# Feature Specification: SpecFlow (Visual Micro-Spec)

**Feature Branch**: `001-specflow`

**Created**: 2026-05-16

**Status**: Draft

**Input**: User description: "Build \"SpecFlow,\" a visual micro-spec implementation engine for a hackathon demo. The application allows developers to visualize a software feature specification as a simple 3-node graph and generate implementation code using IBM Bob's repo-context capabilities. The three nodes are: (1) Feature Node - a text input describing what to build (e.g., \"Create a GET endpoint for user profiles\"), (2) Constraint Node - a text input specifying repo-specific requirements (e.g., \"Must use the existing get_db_connection() function from database.py\"), (3) Output Node - displays the generated implementation code. The nodes are connected by lines in a left-to-right flow. There is a \"Generate\" button that triggers the IBM Bob API to produce the code. The application must be extremely minimal - no authentication, no database persistence, no custom styling, no ability to add/remove nodes. The entire UI is a single page with this fixed graph layout. The purpose is to demonstrate that visualizing intent + constraints produces better, repo-integrated code compared to generic AI generation."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Developer generates repo-aware implementation (Priority: P1)

An engineer types a concise feature into the Feature Node and a repo-specific constraint into the Constraint Node, clicks `Generate`, and the Output Node shows implementation code that references repository symbols required by the constraint.

**Why this priority**: This is the core demo: showing IBM Bob producing repo-integrated code from visual spec + constraint.

**Independent Test**: Enter example inputs and verify the Output contains the constrained repo symbol (e.g., `get_db_connection`).

**Acceptance Scenarios**:
1. **Given** the repo contains a target helper function (e.g., `get_db_connection`), **When** the user inputs a feature that needs DB access and a constraint requiring that function, **Then** the Output contains code that imports/calls that function and is syntactically valid.
2. **Given** identical inputs, **When** the user clicks `Generate` three times, **Then** the output is repeatable (same or consistent variant) for demo reliability.

---

### User Story 2 - Presenter runs repeatable demo (Priority: P2)

Presenter uses pre-baked example inputs (Feature + Constraint) and demonstrates the Output Node producing the same result during a live demo run.

**Why this priority**: Ensures the demo can be executed reliably under time pressure.

**Independent Test**: Execute preset demo inputs and confirm output matches the pre-baked reference.

**Acceptance Scenarios**:
1. **Given** the demo script's preset inputs, **When** the presenter clicks `Generate`, **Then** the Result equals the saved reference output.

---

### Edge Cases

- What happens when the constraint refers to a missing symbol? → Show a clear message in Output Node: "Constraint symbol not found in repo; using best-effort fallback (pre-baked example)."
- What happens when IBM Bob API is unavailable? → Output Node shows a pre-baked fallback implementation and an explicit note that it is pre-baked for demo reliability.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The UI MUST present a fixed, left-to-right 3-node graph: Feature Node → Constraint Node → Output Node.
- **FR-002**: The Feature Node MUST be a text input accepting the feature description.
- **FR-003**: The Constraint Node MUST be a text input accepting repo-specific constraints.
- **FR-004**: The Output Node MUST display generated implementation code and any status/errors.
- **FR-005**: A `Generate` button MUST trigger an IBM Bob API call with the Feature + Constraint and repo context.
- **FR-006**: If IBM Bob is unavailable or fails, the system MUST display a pre-baked fallback implementation.
- **FR-007**: No authentication, persistence, or node-editing features are allowed (explicitly disabled/out-of-scope).
- **FR-008**: The entire application MUST be a single-page app with minimal assets and no custom styling beyond default browser styles.
- **FR-009**: Generated implementation code SHOULD be Python by default (the demo will always produce Python implementations).
 - **FR-009**: Generated implementation code SHOULD be Python by default (the demo will always produce Python implementations).
 - **FR-010**: Generation mode MUST default to pre-baked fallback outputs only for demo reliability; live IBM Bob calls are optional and must be explicitly enabled by the operator.

### Key Entities

- **FeatureInput**: text string describing the implementation intent.
- **ConstraintInput**: text string describing repo-specific constraints or required symbols.
- **GeneratedCode**: string containing implementation code produced by IBM Bob or pre-baked fallback.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Demo produces an output that references a repo-specific symbol (e.g., `get_db_connection`) for at least 3 out of 3 manual runs with the same inputs.
- **SC-002**: A full demo run (start app → generate with preset inputs → show output) completes within 2 minutes on a standard developer laptop.
- **SC-003**: The presenter can demonstrably switch to a pre-baked fallback output within 15 seconds if live generation fails.
- **SC-004**: The feature requires no external credentials and runs locally (network only to IBM Bob API if configured); if network unavailable, fallback is used.

## Assumptions

 - Generation mode defaults to pre-baked fallback outputs for demo reliability; live IBM Bob API calls are optional and must be explicitly enabled.
- The repository contains at least one discoverable helper (e.g., `get_db_connection`) referenced in constraints for demonstration.
- No production deployment is required; the demo may run locally or on a short-lived host.
- UI must remain minimal; any visual polish is explicitly out-of-scope per the hackathon constitution.
 - Default generation language: Python (per clarification session).

## Clarifications

### Session 2026-05-16

- Q: Preferred default code generation language? → A: Always generate Python implementations.
