# CreatorTrust Shield Starter Pack

A runnable hackathon prototype for creator identity protection, simulated deepfake detection, incident response, and cyber-insurance claim review.

## Included vertical slice

The repository demonstrates:

1. A fictional verified creator and trusted registry.
2. Official social accounts, sponsors, and registered media.
3. Simulated SHA-256, video/audio fingerprints, and identity references.
4. A deterministic monitoring scan with four findings.
5. Registry comparison plus simulated AI deepfake analysis.
6. Four classifications: authentic, unauthorized reupload, suspicious, and likely deepfake.
7. Incident evidence and mitigation actions.
8. Claim-loss entry and `ELIGIBLE_FOR_REVIEW` assessment.

No real scraping, embeddings, AI inference, platform integration, takedown, or claim approval is performed.

## Repository Structure

```text
creatortrust-shield-starter/
+-- AGENTS.md
+-- docs/
+-- scripts/
+-- apps/web/          # Next.js frontend
+-- services/api/      # FastAPI backend
```

## Prerequisites

- Node.js 20.9 or newer
- npm
- Python 3.11 or newer
- Git

## One-Time Setup - Windows PowerShell

From the repository root:

```powershell
Set-ExecutionPolicy -Scope Process Bypass
.\scripts\setup.ps1
```

## One-Time Setup - macOS/Linux

```bash
chmod +x scripts/setup.sh scripts/dev.sh
./scripts/setup.sh
```

## Start The Prototype - Windows

From the repository root:

```powershell
Set-ExecutionPolicy -Scope Process Bypass
.\scripts\start-all.ps1
```

This opens separate frontend and backend PowerShell windows.

## Start Manually

Terminal 1:

```powershell
cd services/api
.\.venv\Scripts\Activate.ps1
fastapi dev app/main.py --port 8000
```

Terminal 2:

```powershell
cd apps/web
npm run dev
```

Open `http://localhost:3000`.

## macOS/Linux Development

```bash
./scripts/dev.sh
```

## Checks

Frontend:

```bash
cd apps/web
npm run typecheck
npm test
npm run build
```

Backend:

```bash
cd services/api
pytest
```

## Demo Path

1. Open **Dashboard** to establish the protected creator identity.
2. Open **Trusted registry** to show the registered source of truth.
3. Open **Monitoring** and click **Run monitoring scan**.
4. Select the fake sponsorship finding.
5. Run simulated analysis.
6. Review registry evidence and conceptual AI evidence.
7. Open the incident response view.
8. Demonstrate mitigation actions.
9. Open claim assessment and review financial losses.
10. Show the result: **Eligible for insurer review**.
11. Reset the demo.

See `docs/DEMO_SCRIPT.md` for a five-minute presentation script and `docs/DEMO_CHECKLIST.md` for startup and fallback steps.

## Windows Frontend Recovery

If `npm install` fails or the frontend reports `'next' is not recognized`, run this from the repository root:

```powershell
Set-ExecutionPolicy -Scope Process Bypass
.\scripts\repair-web.ps1
.\scripts\start-all.ps1
```
