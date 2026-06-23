# CreatorTrust Shield

A focused, deterministic, **visually impressive hackathon prototype** that shows how a
content creator's internet identity can be protected — from registering original
content, to fingerprinting it, to monitoring public platforms, to reviewing a deepfake
threat, to filing an incident.

Visual direction: **Editorial Cyber Observatory** (dark glass surfaces, cyber-neon
monitoring, friendly rounded controls, cinematic threat reveals).

> **Prototype.** Every detection, monitoring, fingerprint, face/voice match, and AI
> result is **simulated and deterministic**. The only thing computed for real is the
> SHA-256 (in the browser, via Web Crypto). Nothing is ever sent to a real platform.

---

## 1. Problem & solution

- **Problem.** Creators have their videos reuploaded and their face/voice cloned into
  fake "sponsorships". They have no single place to register what's authentic, watch
  for misuse, and act on it.
- **Solution.** CreatorTrust Shield registers original content as a trusted record,
  generates fingerprints, simulates monitoring of public platforms, surfaces
  unauthorised reuse and likely deepfakes with evidence, and turns a finding into a
  ready-to-file incident.
- **Target user.** Individual content creators and their small teams.

### The user journey

```
Register Content → Generate Fingerprints → Monitor Platforms → Review Suspicious Content → Report Incident
```

### Prototype limitations

No real social-media crawling, platform APIs, deepfake inference, face/voice
embeddings, perceptual fingerprint algorithms, automated takedowns, insurance, or
production authentication. Mocked, deterministic results are intentional.

---

## 2. Architecture

| Layer | Tech |
|---|---|
| Frontend | Next.js 16 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS v4, Lucide icons |
| Backend | FastAPI + Pydantic (Python), in-memory state — **optional** for the redesigned demo |
| Demo state | Client-side React context, deterministic local data |
| Tests | Vitest (frontend unit), pytest (backend), Playwright (frontend e2e smoke) |

**The redesigned demo is frontend-deterministic and runs even if the backend is down.**

| Concern | Location |
|---|---|
| Staged demo UI (one page) | `apps/web/app/page.tsx` |
| Stage components | `apps/web/components/stages.tsx` |
| Deterministic demo data | `apps/web/lib/demo-data.ts` |
| Demo state store (+ real SHA-256) | `apps/web/lib/demo-store.tsx` |
| Visual-effect components | `apps/web/components/observatory.tsx`, `radar.tsx`, `process-log.tsx` |
| Design system / tokens | `apps/web/app/globals.css` |
| Backend API (optional) | `services/api/app/` |
| Legacy routes (redirect to `/`) | `apps/web/app/{dashboard,registry,monitoring,analysis,incidents}` |

---

## 3. Setup

### Requirements

- Node.js 20.9+ (tested on 24.14)
- npm
- Python 3.11+ (tested on 3.14) — **only needed if you want the optional backend**
- Git

### Install (Windows PowerShell)

```powershell
cd apps/web
npm install
```

Optional backend:

```powershell
cd services/api
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
```

### Environment variables

- `NEXT_PUBLIC_API_BASE_URL` (optional) — backend base URL; defaults to
  `http://localhost:8000/api/v1`. The redesigned demo does not require it.
- `CREATORTRUST_ALLOWED_ORIGINS` (backend) — CORS allow-list; defaults to
  `http://localhost:3000`.

### Run

Frontend (this is all you need for the demo):

```powershell
cd apps/web
npm run dev
```

Open **http://localhost:3000**.

Optional backend (separate terminal):

```powershell
cd services/api
.\.venv\Scripts\python.exe -m uvicorn app.main:app --port 8000
```

### Build & checks

```powershell
cd apps/web
npm run typecheck      # tsc --noEmit
npm test               # vitest unit tests
npm run build          # production build
npm run e2e            # Playwright journey smoke (needs: npx playwright install chromium + dev server)
```

```powershell
cd services/api
.\.venv\Scripts\python.exe -m pytest
```

---

## 4. Demo guide (≈2 minutes)

1. **Open Overview** at `http://localhost:3000`. Scroll the editorial story.
2. **Start Demo.**
3. **Fill Demo Data** — loads Maya Chen / *GlowSkin Summer Campaign* / `@MayaCreates`.
4. **Register and Protect Content.**
5. **Explain hashes & fingerprints** — SHA-256 (real), video/audio fingerprints, face
   & voice references (deterministic prototype IDs). Hover the `?` tooltips.
6. **Start Platform Monitoring** — watch the radar light up YouTube, TikTok, Instagram,
   X, Facebook, Reddit, and public websites.
7. **Explain the radar** — central CreatorTrust node, platform nodes, scan beam; TikTok
   flags red as the threat signal travels inward.
8. **Reveal findings** — Authentic (YouTube), Unauthorised Redistribution (Instagram),
   Suspicious username (X), and the Critical **Likely Deepfake** (TikTok).
9. **Open the TikTok deepfake.**
10. **Explain the evidence** — unofficial source, 96% face match, 89% voice match,
    sponsor *not registered*, 94% simulated deepfake probability.
11. **Report the incident** — the form is pre-filled from the finding.
12. **Show the incident summary** — `CTS-INC-2026-0042`, Critical, 6 evidence items.
    Optionally **Download Mock Evidence Report**.
13. **Restart** with the **Restart Demo** button (or the **Reset** button in the header).

---

## 5. Prototype honesty

- **Monitoring is simulated** — no live crawling or platform APIs.
- **AI results are simulated** — deepfake/face/voice scores are fixed values.
- **Fingerprint identifiers are prototype values** (`VF-…`, `AF-…`, `FACE-…`, `VOICE-…`).
- **SHA-256 may be real** — computed in-browser via Web Crypto from the form inputs.
- **Incident actions do not contact real platforms.**
- **Mock reports are demonstration artefacts**, not legal documents.
- A **"Demo Mode · Prototype"** badge is always visible in the header.

---

## 6. Troubleshooting

| Symptom | Fix |
|---|---|
| Port 3000 in use | Stop the other process, or `set PORT=3001 && npm run dev`. |
| Backend unavailable | Not required — the demo runs on local data. Start it only for `/docs`. |
| `'next' is not recognized` | `npm install` did not finish; re-run it in `apps/web`. |
| Dev server shows `Cannot find module` after a build | Stop dev, delete `apps/web/.next/dev`, restart `npm run dev` (running `build` while `dev` is live can corrupt the Turbopack dev cache). |
| Build failures | Run `npm run typecheck` to see the exact error. |
| Missing assets | Demo media is selected from a dropdown — no real upload needed. |
| Reset | Header **Reset** button or **Restart Demo** restores the initial state. |
| Browser cache | Hard refresh (Ctrl+Shift+R). |
| Upload problems | The demo uses a prepared file picker; real file bytes are never uploaded. |

---

## 7. Presentation checklist

- [ ] Dependencies installed (`apps/web` `npm install`).
- [ ] `npm run dev` starts and `http://localhost:3000` opens.
- [ ] Mock/local fallback works (demo runs with backend off).
- [ ] Demo reset works (header Reset / Restart Demo).
- [ ] Sample data available (**Fill Demo Data**).
- [ ] Journey tested twice end-to-end.
- [ ] Browser zoom at 100%.
- [ ] Notifications disabled.
- [ ] Backup screenshots available in `docs/screenshots/`.

---

## 8. More docs

- `docs/PROJECT_AUDIT.md` — audit + transformation addendum.
- `docs/VISUAL_REFERENCE_AUDIT.md` — design principles (Editorial Cyber Observatory).
- `docs/PROTOTYPE_SCOPE.md`, `docs/API_CONTRACTS.md` — original scope & backend contracts.
- `AGENTS.md` — product invariant and constraints.

### Design references

`design-reference/` is for visual inspiration **only** — not imported into the app, no
vendor/compiled CSS or font files copied. See `docs/VISUAL_REFERENCE_AUDIT.md`.
