# Demo Readiness Checklist

## Startup

- From repository root, start backend and frontend:

```powershell
.\scripts\start-all.ps1
```

- Manual backend fallback:

```powershell
cd services/api
.\.venv\Scripts\Activate.ps1
fastapi dev app/main.py --port 8000
```

- Manual frontend fallback:

```powershell
cd apps/web
npm run dev
```

## Health Check

- Open `http://localhost:3000/dashboard`.
- Confirm the header shows `API connected`.
- Backend direct check:

```powershell
Invoke-RestMethod http://localhost:8000/api/v1/health
```

Expected:

```json
{"status":"ok","service":"creatortrust-api"}
```

## Reset

- Click `Reset demo` in the left navigation.
- Confirm the dialog.
- Expected: dashboard opens and previous scan, incident, action, and claim state is cleared.
- API fallback:

```powershell
Invoke-RestMethod -Method Post http://localhost:8000/api/v1/demo/reset
```

## Browser Preparation

- Use Chrome or Edge.
- Browser zoom: 100 percent.
- Recommended laptop resolution: 1280 x 720 or higher.
- Close extra tabs and notification-heavy apps.
- Keep DevTools closed unless debugging.
- If text looks stale after a code change, restart `npm run dev` and reload.

## Primary Click Path

1. Dashboard
2. Trusted registry
3. Monitoring
4. Run monitoring scan
5. Fake sponsorship finding -> Analyse finding
6. Run CreatorTrust analysis
7. Open incident response
8. Complete all five mitigation actions
9. Continue to insurance assessment
10. Assess eligibility
11. Show `Eligible for insurer review`
12. Reset demo

## Expected Deterministic Results

| Finding | Classification | Risk |
|---|---|---|
| Official creator video | `AUTHENTIC` | `LOW` |
| Unofficial reupload | `UNAUTHORIZED_REUPLOAD` | `MEDIUM` |
| Fake sponsorship | `LIKELY_DEEPFAKE` | `CRITICAL` |
| Similar username | `SUSPICIOUS` | `MEDIUM` |

Critical fake-sponsorship claim:

- Claimed loss: `A$15,000`
- Estimated eligible amount: `A$12,000`
- Status: `ELIGIBLE_FOR_REVIEW`

## Backup Screenshots

- Current audit screenshots are stored under:
  - `artifacts/ui-audit/after-hardening/`
- If the live browser fails, use the latest `after` screenshots to explain:
  - dashboard;
  - registry;
  - monitoring;
  - analysis;
  - incident response;
  - claim assessment.

## Validation Commands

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

Functional browser/API verifier:

```powershell
cd artifacts/ui-audit/tools
npm install --no-audit --no-fund
node verify-functional-journey.mjs
node trace-journey.mjs
```

## Recovery Steps

- API unavailable:
  - Click the API status chip to retry.
  - Restart backend if it remains unavailable.
- Frontend stale or unresponsive:
  - Restart `npm run dev`.
  - Reload `http://localhost:3000/dashboard`.
- Demo state looks wrong:
  - Use `Reset demo`.
  - If necessary, call `POST /api/v1/demo/reset`.
- Direct route opened too early:
  - Analysis page can load scan state and retry.
  - Incident page links back to analysis or monitoring.
  - Claim page links back to threat analysis.
- Unknown route:
  - Use the app not-found screen to return to dashboard.
