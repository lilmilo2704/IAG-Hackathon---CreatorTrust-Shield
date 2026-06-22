# Frontend Audit

## Current Problems

- The application preserves the correct CreatorTrust Shield workflow, but the UI reads as a starter prototype rather than a polished cyber-risk and insurance SaaS product.
- The application shell is desktop-first. The sidebar occupies normal document flow on small screens, so mobile users see navigation before page content and there is no dedicated mobile navigation pattern.
- The header does not provide breadcrumbs, page context, or a clear demo status beyond the API health chip.
- The dashboard does not yet communicate the full operating picture requested for the demo: protected identity, registered accounts, content, monitoring coverage, active threats, critical incidents, protected exposure, recent activity, risk distribution, and scan action.
- Trusted Registry includes the correct entities but needs stronger separation between creator identity, official accounts, sponsors, original content, simulated hashes, media fingerprints, and face/voice references.
- Monitoring has deterministic scan behavior and duplicate-scan prevention, but the finding cards do not clearly map to the six monitoring categories: similar usernames, fake accounts, unauthorized reuploads, fake sponsorships, fake announcements, and suspicious AI-generated content.
- Threat analysis correctly separates registry evidence from simulated AI evidence, but the page needs clearer hierarchy for final classification, model scores, and the warning that face/voice match means representation rather than authenticity.
- Incident response has simulated actions, but action completion feedback is understated and the page lacks a complete incident summary, severity framing, timeline, evidence package context, and financial-impact framing.
- Insurance assessment preserves `ELIGIBLE_FOR_REVIEW`, but loss categories and evidence summary need to be more explicit so it never appears like automatic claim approval.
- Shared UI primitives are too thin. Important states such as empty, loading, error, status badges, risk badges, evidence rows, timelines, metric cards, and page containers are repeated or ad hoc.
- There are no custom app-level not-found or client error states.
- Typography, spacing, card radius, borders, and shadows are mostly consistent but not yet strong enough for a judged demo.
- The frontend does not currently add tests for business-critical presentation rules such as preserving `ELIGIBLE_FOR_REVIEW` language.

## API Integration Findings

- Existing backend contracts are sufficient for the redesign. No API contract change is proposed.
- Seeded data covers the four required deterministic scenarios: `AUTHENTIC`, `UNAUTHORIZED_REUPLOAD`, `SUSPICIOUS`, and `LIKELY_DEEPFAKE`.
- Health checks, scan, analysis, action, incident, and claim APIs are already exposed through `apps/web/lib/api.ts`.
- Baseline frontend tests require worker spawning on Windows; inside the managed sandbox Vitest produced `spawn EPERM`, but it passed when allowed to run normally.
- Baseline Next build also hit a sandbox `EPERM` while renaming files in `.next`, then passed outside the sandbox.

## Proposed Information Architecture

1. Dashboard: executive command centre and demo starting point.
2. Trusted Registry: verified creator source of truth and simulated fingerprint inventory.
3. Monitoring: deterministic public-platform scan and seeded suspicious-content queue.
4. Threat Analysis: registry comparison, simulated AI model evidence, classification, and risk.
5. Incident Response: evidence-backed incident report, response timeline, and simulated mitigation actions.
6. Insurance Assessment: documented loss categories and insurer-review eligibility.

The root route should continue redirecting to Dashboard. No separate generic upload detector route should be introduced.

## Design Direction

- Use a dark navy application shell with light content surfaces.
- Use restrained indigo, blue, violet, and cyan accents.
- Reserve red and orange for high or critical risk. Reserve green for verified or low-risk states.
- Keep cards purposeful: repeated records, framed tools, incident panels, and tables.
- Avoid excessive gradients and generic AI visuals.
- Use dense but readable dashboard layouts suited to creators, insurers, and hackathon judges.
- Clearly label all simulated monitoring, fingerprint, AI, external-action, and insurance outputs as prototype data without making the UI look unfinished.

## Component Strategy

- Expand `components/ui.tsx` with reusable page, badge, metric, evidence, timeline, table, empty, loading, error, and confirmation primitives.
- Keep `components/sidebar.tsx` as the application navigation owner, but add responsive mobile navigation, creator summary, prototype indicator, and better action feedback.
- Keep `components/health-status.tsx` for backend status, but improve visual states and accessibility.
- Add route-level `not-found.tsx` and `error.tsx`.
- Keep the API wrapper stable and add presentation tests for status/risk/language helpers.

## Implementation Order

1. Improve global styling and application shell.
2. Expand shared UI primitives.
3. Redesign Dashboard around the full workflow and demo metrics.
4. Redesign Trusted Registry with clearer source-of-truth sections.
5. Redesign Monitoring with staged deterministic scan, category coverage, and stronger finding cards.
6. Redesign Threat Analysis with separate registry and simulated AI evidence.
7. Redesign Incident Response with timeline, severity, evidence, impact, and action completion.
8. Redesign Insurance Assessment with loss categories, evidence summary, and `ELIGIBLE_FOR_REVIEW` framing.
9. Add not-found and error states.
10. Add or improve tests, then run validation and browser inspection.
