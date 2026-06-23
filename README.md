# CreatorTrust Shield

A runnable hackathon prototype for protecting a content creator's internet identity with a trusted registry, original-content registration, simulated monitoring, simulated AI analysis, and incident response.

## Included Vertical Slice

The repository demonstrates:

1. A fictional verified creator and trusted registry.
2. Official social accounts, sponsors, and registered media.
3. Metadata-only registration for new original content.
4. Simulated SHA-256, video/audio fingerprints, and identity references.
5. A deterministic monitoring scan with four findings.
6. Registry comparison plus simulated AI deepfake analysis.
7. Four classifications: authentic, unauthorized reupload, suspicious, and likely deepfake.
8. Incident evidence and creator identity response actions.

No real scraping, embeddings, AI inference, file storage, platform integration, takedown, payment, or insurance claim workflow is performed.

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

## Start The Prototype - Windows

From the repository root:

```powershell
Set-ExecutionPolicy -Scope Process Bypass
.\scripts\start-all.ps1
```

Open `http://localhost:3000/dashboard`.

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
3. Register original content metadata and show generated simulated fingerprints.
4. Open **Monitoring** and click **Run monitoring scan**.
5. Select the fake sponsorship finding.
6. Run simulated analysis.
7. Review registry evidence and conceptual AI evidence.
8. Open the incident response view.
9. Demonstrate identity response actions.
10. Reset the demo.

See `docs/DEMO_SCRIPT.md` for a five-minute presentation script and `docs/DEMO_CHECKLIST.md` for startup and fallback steps.

## Windows Frontend Recovery

If `npm install` fails or the frontend reports `'next' is not recognized`, run this from the repository root:

```powershell
Set-ExecutionPolicy -Scope Process Bypass
.\scripts\repair-web.ps1
.\scripts\start-all.ps1
```

# Design References

These files are provided for visual analysis only.

- Do not import them into the application.
- Do not copy vendor or compiled CSS wholesale.
- Extract design principles and create original CreatorTrust Shield components.
- The Fly.io website and related stylesheet are inspiration references only.