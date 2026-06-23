# Demo Readiness Checklist

## Startup

From repository root:

```powershell
Set-ExecutionPolicy -Scope Process Bypass
.\scripts\start-all.ps1
```

Manual backend fallback:

```powershell
cd services/api
.\.venv\Scripts\Activate.ps1
fastapi dev app/main.py --port 8000
```

Manual frontend fallback:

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
- Expected: dashboard opens and uploaded demo content, scan, analysis, incident, and action state are cleared.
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

1. Dashboard.
2. Trusted registry.
3. Register original content metadata.
4. Monitoring.
5. Run monitoring scan.
6. Fake sponsorship finding -> Analyse finding.
7. Run CreatorTrust analysis.
8. Open incident response.
9. Complete all five identity response actions.
10. Reset demo.

## Expected Deterministic Results

| Finding | Classification | Risk |
|---|---|---|
| Official creator video | `AUTHENTIC` | `LOW` |
| Unofficial reupload | `UNAUTHORIZED_REUPLOAD` | `MEDIUM` |
| Fake sponsorship | `LIKELY_DEEPFAKE` | `CRITICAL` |
| Similar username | `SUSPICIOUS` | `MEDIUM` |

## Backup Screenshots

Current audit screenshots are stored under:

- `artifacts/ui-audit/identity-pivot/`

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
- Unknown route:
  - Use the app not-found screen to return to dashboard.
