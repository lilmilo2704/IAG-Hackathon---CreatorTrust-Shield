# CreatorTrust Shield Starter Pack

A runnable hackathon prototype for creator identity protection, simulated deepfake detection, incident response, and cyber-insurance claim review.

## Included vertical slice

The repository already demonstrates:

1. A fictional verified creator and trusted registry.
2. Official social accounts, sponsors, and registered media.
3. Simulated SHA-256, video/audio fingerprints, and identity references.
4. A deterministic monitoring scan with four findings.
5. Registry comparison plus simulated AI deepfake analysis.
6. Four classifications: authentic, unauthorized reupload, suspicious, and likely deepfake.
7. Incident evidence and mitigation actions.
8. Claim-loss entry and `ELIGIBLE_FOR_REVIEW` assessment.

No real scraping, embeddings, AI inference, platform integration, or claim approval is performed.

## Repository structure

```text
creatortrust-shield-starter/
├── AGENTS.md
├── docs/
├── scripts/
├── apps/web/          # Next.js frontend
└── services/api/      # FastAPI backend
```

## Prerequisites

- Node.js 20.9 or newer
- npm
- Python 3.11 or newer
- Git

## One-time setup — Windows PowerShell

From the repository root:

```powershell
Set-ExecutionPolicy -Scope Process Bypass
./scripts/setup.ps1
```

## One-time setup — macOS/Linux

```bash
chmod +x scripts/setup.sh scripts/dev.sh
./scripts/setup.sh
```

## Start the prototype — Windows

```powershell
./scripts/dev.ps1
```

This opens separate frontend and backend PowerShell windows.

## Start manually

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

## macOS/Linux development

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

## Demo path

1. Open **Registry** to establish the trusted source of truth.
2. Open **Monitoring** and click **Run monitoring scan**.
3. Select **Fake crypto sponsorship**.
4. Run simulated analysis.
5. Review registry evidence and conceptual AI evidence.
6. Open the incident response view.
7. Demonstrate mitigation actions.
8. Open claim assessment and enter financial losses.
9. Show the result: **Eligible for insurer review**.

See `docs/DEMO_SCRIPT.md` for a presentation script and `docs/CODEX_PROMPTS.md` for the next safe Codex tasks.

### Windows frontend recovery

If `npm install` fails or the frontend reports `'next' is not recognized`, run this from the repository root:

```powershell
Set-ExecutionPolicy -Scope Process Bypass
./scripts/repair-web.ps1
./scripts/dev.ps1
```

### Start everything
From project root, paste as below:

cd C:\D\UTS-TestFest-Hackathon\IAG

Set-ExecutionPolicy -Scope Process Bypass
.\scripts\start-all.ps1