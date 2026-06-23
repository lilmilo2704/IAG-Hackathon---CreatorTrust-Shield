# Validation

## Required Commands

Frontend:

```powershell
cd apps/web
npm run typecheck
npm test
npm run build
```

Backend:

```powershell
cd services/api
.\.venv\Scripts\python.exe -m pytest
```

## What Validation Covers

- TypeScript route and component correctness.
- Presentation helper tests for classifications, risk levels, and currency formatting.
- Backend health, creator registry, content registration, deterministic monitoring, deterministic analysis, idempotent actions, creator advisory action, and reset behavior.
- Production Next.js build.

## What Validation Does Not Cover

The prototype does not validate real monitoring, AI inference, fingerprint generation, platform actions, file storage, or identity matching because those capabilities are intentionally simulated for the hackathon prototype.
