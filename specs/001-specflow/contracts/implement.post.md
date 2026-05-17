# API Contract: POST /implement

Endpoint: `POST /implement`

Request JSON:

{
  "feature": "string",
  "constraint": "string"
}

Response 200 JSON (pre-baked hit):

{
  "status": "ok",
  "id": "<fingerprint>",
  "language": "python",
  "code": "<string containing python code>",
  "notes": "pre-baked"
}

Response 404 JSON (not found):

{
  "status": "not_found",
  "message": "pre-baked implementation not found; returning fallback",
  "fallback_id": "<id>",
  "code": "<fallback code>"
}

Errors:
- 400: missing `feature` or `constraint` fields.
- 500: server error

Example request:

{
  "feature": "Create a GET endpoint for user profiles",
  "constraint": "Must use get_db_connection() from database.py"
}
