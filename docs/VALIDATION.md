# Starter Pack Validation

Validated on 23 June 2026 before packaging.

## Backend

Command:

```bash
cd services/api
pytest -q
```

Result:

```text
4 passed
```

Covered behavior:

- health endpoint;
- seeded creator registry;
- monitoring scan;
- critical fake-sponsorship analysis;
- claim result remains `ELIGIBLE_FOR_REVIEW` rather than automatic approval.

## Frontend

Commands:

```bash
cd apps/web
npm run typecheck
npm test
npm run build
npm audit --audit-level=moderate
```

Results:

```text
TypeScript: passed
Unit tests: 2 passed
Next.js production build: passed
npm audit: 0 known vulnerabilities
```

## Routes produced by the build

```text
/
/dashboard
/registry
/monitoring
/analysis/[id]
/incidents/[id]
/claims/[id]
```

## Important limitation

This validation confirms that the prepared code, contracts, tests, and production build work. It does not validate real monitoring, AI inference, fingerprint generation, platform actions, or insurance underwriting because those capabilities are intentionally simulated for the hackathon prototype.
