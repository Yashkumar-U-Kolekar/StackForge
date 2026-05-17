# AI-Model-Trainer (48-Hour Hackathon) Constitution

<!--
Sync Impact Report
Version change: unknown -> 1.0.0
Modified principles:
- Ruthless scope control (NEW)
- Pre-baked over live (NEW)
- Zero polish budget (NEW)
- IBM Bob as the engine (NEW)
- Demo-first architecture (NEW)
Added sections: Additional Constraints, Development Workflow
Removed sections: none
Templates requiring updates:
- .specify/templates/plan-template.md ⚠ pending
- .specify/templates/spec-template.md ⚠ pending
- .specify/templates/tasks-template.md ⚠ pending
- .specify/templates/commands/*.md ⚠ pending
Follow-up TODOs:
- RATIFICATION_DATE: TODO(RATIFICATION_DATE): confirm original adoption date
-->

## Core Principles

### Ruthless scope control (NON-NEGOTIABLE)
Every feature MUST directly contribute to the demo "wow" moment. If a feature does not materially improve the core demo narrative or reduce risk to delivering it within 48 hours, it MUST be cut. Rationale: tight timebox requires single-minded focus.

### Pre-baked over live (PREFERENCE)
Prefer hardcoded, tested, and reproducible outputs over risky live generation. When a dynamic result is required for the demo, provide a pre-baked, representative variant that demonstrates capability without runtime unpredictability.

### Zero polish budget (TRADEOFF)
Functionality beats aesthetics. Prioritize clear, working flows that can be demonstrated end-to-end; visual polish, animations, and non-essential UI refinements are out of scope unless they directly affect the demo narrative.

### IBM Bob as the engine (MANDATE)
All technical decisions MUST prioritize showcasing IBM Bob's repo-context capabilities. Engine integrations, data flows, and UI prompts should highlight Bob's ability to reason over repository contents and produce repeatable demo outputs.

### Demo-first architecture (PROCESS)
Design the demo flow, success criteria, and failure modes BEFORE writing application code. Architecture choices MUST be driven by the demo script and rollback scenarios to ensure the team can reliably present the "wow" moment.

## Additional Constraints
Timebox: All work is constrained to the 48-hour hackathon window. Use single-owner features, minimal cross-team coordination, and explicit cut criteria. Keep external dependencies minimal; where risk exists, fallback to pre-baked assets.

Technology constraint: Prioritize tools and approaches that accelerate a demo: scripted data, local mocks, and deterministic seed values. IBM Bob must be integrated as the primary reasoning engine; other services are allowed only when they demonstrably enable the demo.

Security & compliance: Do not ship secrets or production credentials. Any demo data MUST be synthetic or sanitized.

## Development Workflow
- Demo script first: Write the demo narrative and acceptance checklist before implementation.
- MVP cutline: Identify the minimal set of interactions that prove the concept; implement those first.
- Single source demos: Prefer a single, repeatable demo path rather than many branching scenarios.
- Testing: Use manual smoke tests and a small set of automated checks for mission-critical paths (demo steps). Hardcode representative responses for complex integrations.
- Code ownership: Assign clear owners per demo area and require at least one dry-run prior to the final demo.

## Governance
This constitution governs engineering and demo choices for the 48-hour hackathon project. Amendments during the hackathon are allowed only by the core team lead and MUST be recorded with rationale.

All decisions should be evaluated against the principles above; if a decision conflicts with a principle, it MUST be documented and approved by the lead.

**Version**: 1.0.0 | **Ratified**: TODO(RATIFICATION_DATE): confirm original adoption date | **Last Amended**: 2026-05-16

