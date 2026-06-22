# Five-Minute Demo Script

## Goal

Show that CreatorTrust Shield is a registry-led creator identity protection and cyber-insurance workflow, not a generic video deepfake detector.

## Pre-Demo Setup

1. Start backend and frontend.
2. Open `http://localhost:3000/dashboard`.
3. Confirm the header shows `API connected`.
4. Click `Reset demo` in the left navigation and confirm.
5. Keep browser zoom at 100 percent.

## 0:00-0:35 - Product Framing

Click path: `/dashboard`

Narration:

> CreatorTrust Shield protects creators from AI identity abuse. The key idea is a trusted creator registry: official accounts, sponsors, original content, and identity references are registered before monitoring begins. The product then combines registry evidence, simulated AI analysis, response workflow, and cyber-insurance eligibility review.

Expected result:

- Dashboard shows Maya Chen / MayaTech as a verified fictional creator.
- Protection status is `Registry verified`.
- Active exposure highlights the critical fake-sponsorship scenario.

Fallback:

- If the API badge says unavailable, click it to retry. If it remains unavailable, restart the FastAPI service and reload.

## 0:35-1:15 - Trusted Registry

Click path: `Trusted registry`

Narration:

> This is the source of truth. Maya has registered official publishing accounts, approved sponsors, original media, and simulated hashes and fingerprints. These are deterministic prototype values, but they show the boundaries that later real fingerprint, face, and voice services would replace.

Expected result:

- Verified identity card appears.
- Official accounts: YouTube, TikTok, Instagram.
- Approved sponsors: NovaPhone, CloudPeak, LumiCam.
- Three original videos show simulated SHA-256, video fingerprints, audio fingerprints, face reference, and voice reference.

Fallback:

- If registry data fails to load, confirm backend health at `http://localhost:8000/api/v1/health`.

## 1:15-2:00 - Monitoring Scan

Click path: `Monitoring` -> `Run monitoring scan`

Narration:

> This scan is not live crawling. It loads four deterministic prepared findings so the judges can see the full classification range every time.

Expected result:

- Scan progress runs briefly.
- Four findings appear:
  - Official creator video: `AUTHENTIC`, `LOW`.
  - Unofficial reupload: `UNAUTHORIZED_REUPLOAD`, `MEDIUM`.
  - Similar username announcement: `SUSPICIOUS`, `MEDIUM`.
  - Fake crypto sponsorship: `LIKELY_DEEPFAKE`, `CRITICAL`.

Fallback:

- If no findings appear, click `Run monitoring scan` once more.
- Duplicate clicks while scanning are disabled.

## 2:00-3:00 - Threat Analysis

Click path: on the TikTok fake sponsorship card, click `Analyse finding` -> `Run CreatorTrust analysis`

Narration:

> Analysis is deliberately split into two evidence streams. Registry evidence checks source, fingerprint, identity representation, and sponsor authorization. Simulated AI evidence estimates manipulation, voice cloning, and lip-sync anomalies. A high face or voice match means the media appears to represent Maya. It does not prove authenticity.

Expected result:

- Final classification: `LIKELY_DEEPFAKE`.
- Risk: `CRITICAL`.
- Deepfake probability: `94%`.
- Face match: `96%`.
- Voice match: `89%`.
- Sponsor validation: unregistered sponsor.

Fallback:

- If this route is opened before a scan, click `Run CreatorTrust analysis`; the page will load the deterministic scan state and retry.
- If an unknown finding ID is opened, use `Back to monitoring`.

## 3:00-4:05 - Incident Response

Click path: `Open incident response`

Narration:

> The incident report turns evidence into action. These buttons are simulated workflow actions; they do not send real takedown requests, sponsor messages, or insurer submissions.

Click these actions:

1. `Generate evidence package`
2. `Prepare takedown request`
3. `Prepare sponsor notification`
4. `Start incident response`
5. `Escalate to insurer`

Expected result:

- Each action becomes completed and cannot be duplicated.
- Incident status moves to `Escalated To Insurer` after insurer escalation.
- Response progress reaches `5 / 5`.

Fallback:

- If the incident route is opened before analysis, use `Open threat analysis`.
- If an action is already complete, continue to the next action.

## 4:05-4:50 - Insurance Assessment

Click path: `Continue to insurance assessment` -> `Assess eligibility`

Narration:

> The prototype compiles measurable loss categories for human insurer review. It never approves or pays a claim automatically.

Expected result:

- Total claimed loss: `A$15,000`.
- Estimated eligible amount: `A$12,000`.
- Claim status: `Eligible for insurer review`.
- Raw status remains `ELIGIBLE_FOR_REVIEW`.

Fallback:

- If the claim page is opened before analysis, click `Open threat analysis`.
- If the claim has already been assessed, the stored in-memory result reloads on refresh.

## 4:50-5:00 - Close and Reset

Click path: left navigation `Reset demo` -> confirm.

Narration:

> CreatorTrust Shield does not claim perfect deepfake detection. It combines a trusted creator registry with simulated AI evidence to help creators detect, respond, recover, and substantiate insured loss.

Expected result:

- App returns to dashboard.
- Scan, incidents, mitigation actions, and claim assessment are cleared.
- Seeded creator registry remains available.
