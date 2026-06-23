# Prototype API Contracts

Base URL: `http://localhost:8000/api/v1`

## Health

`GET /health`

Returns API health.

## Creator Registry

Seed creator ID: `creator-maya-chen`

`GET /creators/{creator_id}`

Returns the fictional verified creator profile, official accounts, and approved sponsors.

`GET /creators/{creator_id}/content`

Returns seeded original content plus any metadata-only content registered during the current in-memory demo session.

`POST /creators/{creator_id}/content`

Registers original content metadata and returns deterministic simulated fingerprint data. The prototype does not store binary files.

Request example:

```json
{
  "title": "Privacy Settings Walkthrough",
  "content_type": "VIDEO",
  "original_platform": "Local upload",
  "source_url": "local-demo-upload",
  "description": "Original tutorial registered during the demo.",
  "rights_holder": "MayaTech",
  "campaign": "Security basics",
  "tags": ["privacy", "tutorial"],
  "file_name": "privacy-settings.mp4",
  "file_size": 48192000
}
```

## Monitoring

`POST /monitoring/scan`

Returns the four seeded findings.

`GET /monitoring/findings`

Returns the current in-memory monitoring findings.

## Analysis And Incidents

`POST /incidents/{finding_id}/analyse`

Returns deterministic registry evidence, simulated AI evidence, classification, and risk.

`GET /incidents/{finding_id}`

Returns the analysed incident, or `404` before analysis.

`POST /incidents/{finding_id}/actions/{action_name}`

Supported demonstration action names:

- `evidence-package`
- `takedown-request`
- `notify-sponsor`
- `incident-response`
- `publish-advisory`

## Demo State

`POST /demo/reset`

Clears uploaded demo content, scan, analysis, and action state. Seed JSON remains unchanged.
