# Prototype API Contracts

Base URL: `http://localhost:8000/api/v1`

## Health

`GET /health`

## Creator registry

`GET /creators/{creator_id}`

`GET /creators/{creator_id}/content`

Seed creator ID: `creator-maya-chen`

## Monitoring

`POST /monitoring/scan`

Returns the four seeded findings.

`GET /monitoring/findings`

## Analysis and incidents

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
- `escalate-insurer`

## Claims

`GET /claims/{incident_id}`

Returns the stored in-memory claim assessment, or `404` before assessment.

`GET /claims/{incident_id}/state`

Returns `{ "assessment": null }` before assessment or the stored in-memory assessment after assessment. This is used by the frontend to preserve normal navigation without treating an unassessed claim as an error.

`POST /claims/assess`

Request example:

```json
{
  "incident_id": "finding-fake-sponsorship",
  "losses": {
    "lost_sponsorship": 9000,
    "demonetisation": 2500,
    "legal_costs": 2000,
    "takedown_costs": 500,
    "investigation_costs": 750,
    "crisis_communication": 250
  }
}
```

The strongest positive result is `ELIGIBLE_FOR_REVIEW`.

## Demo state

`POST /demo/reset`

Clears in-memory scan, analysis, action, and claim state. Seed JSON remains unchanged.
