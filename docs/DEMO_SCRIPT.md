# CreatorTrust Shield Demo Script

## Goal

Show that CreatorTrust Shield protects a content creator's internet identity by combining a trusted creator registry, original-content registration, simulated monitoring, registry comparison, conceptual AI analysis, and response actions.

Target timing: five minutes.

## Setup

- Start backend and frontend with `.\scripts\start-all.ps1`.
- Open `http://localhost:3000/dashboard`.
- Confirm `API connected`.
- Click `Reset demo` before presenting.

## 0:00-0:40 - Dashboard

Click path: `Dashboard`

Narration:

> CreatorTrust Shield protects a creator's internet identity. It starts from a trusted registry rather than a generic one-off detector. Maya Chen has official accounts, sponsors, original content, and identity references registered before monitoring begins.

Expected result:

- Verified fictional creator is visible.
- Dashboard shows registered accounts, original content, monitoring coverage, active threats, and deterministic scenarios.

## 0:40-1:50 - Trusted Registry And Upload

Click path: `Trusted registry`

Narration:

> This is the source of truth. The creator can register original videos, images, or audio with metadata. In this prototype the file is not stored; the app records metadata and generates simulated fingerprints to demonstrate how future hashing and identity matching services would work.

Demo action:

1. Click the upload area.
2. Choose any local video, image, or audio file.
3. Enter a title such as `Demo Original Tutorial`.
4. Add metadata notes such as `Original content registered during presentation`.
5. Click `Register content and generate fingerprints`.

Expected result:

- The content appears in the Original Content Vault.
- Simulated SHA-256, video/audio fingerprints, and face/voice status are shown.

Fallback:

- If file selection is awkward during presentation, enter metadata and submit without selecting a file. The app still registers a metadata-only demo record.

## 1:50-2:35 - Monitoring

Click path: `Monitoring` -> `Run monitoring scan`

Narration:

> Monitoring is simulated with prepared local findings. The important part is the workflow: suspicious public content is compared against the creator's trusted registry.

Expected result:

- Four deterministic findings appear.
- Required scenarios are preserved:
  - `AUTHENTIC` / `LOW`
  - `UNAUTHORIZED_REUPLOAD` / `MEDIUM`
  - `LIKELY_DEEPFAKE` / `CRITICAL`
  - `SUSPICIOUS` / `MEDIUM`

## 2:35-3:30 - Threat Analysis

Click path: fake sponsorship finding -> `Analyse finding` -> `Run CreatorTrust analysis`

Narration:

> The system separates registry evidence from simulated AI evidence. A high face or voice match means the content appears to represent Maya; it is not proof of authenticity. Authenticity depends on source, fingerprint, sponsor, and AI evidence together.

Expected result:

- Final classification: `Likely Deepfake`.
- Risk: `CRITICAL`.
- Registry evidence and simulated AI evidence are displayed separately.

Fallback:

- If analysis is opened before scan state exists, the page loads deterministic findings and retries analysis.

## 3:30-4:35 - Incident Response

Click path: `Open incident response`

Narration:

> The incident page turns evidence into action. These buttons are simulated, but they show the actions a creator or protection team would take.

Demo actions:

1. `Generate evidence package`
2. `Prepare takedown request`
3. `Prepare sponsor notification`
4. `Start incident response`
5. `Prepare creator advisory`

Expected result:

- Buttons become completed.
- Incident status moves through the identity response workflow.
- No real external request is sent.

## 4:35-5:00 - Reset

Click path: `Reset demo`

Narration:

> Reset clears uploaded demo content, scan results, analysis, and response progress so the prototype can be presented again from a clean state.

Expected result:

- Dashboard opens.
- Uploaded demo content and in-memory incident progress are cleared.
