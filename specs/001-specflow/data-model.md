# Data Model

Entities:

- FeatureInput
  - `text`: string — user-entered description of what to build

- ConstraintInput
  - `text`: string — repo-specific constraint text (e.g., require `get_db_connection`)

- GeneratedCodeEntry
  - `id`: string — normalized fingerprint of Feature+Constraint
  - `language`: string — `python`
  - `code`: string — the implementation code to display
  - `notes`: optional string — metadata about source (pre-baked or live)

Storage: pre-baked JSON file (`prebaked.json`) keyed by `id`.
