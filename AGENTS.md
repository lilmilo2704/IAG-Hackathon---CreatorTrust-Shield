# CreatorTrust Shield — Codex Instructions

## Read first

Before changing code, read:

1. `docs/PROJECT_CONTEXT.md`
2. `docs/PROTOTYPE_SCOPE.md`
3. `docs/API_CONTRACTS.md`
4. This file

## Product invariant

CreatorTrust Shield is **not** a standalone “upload a video and detect a deepfake” tool.

The prototype must preserve this workflow:

Creator registration → trusted creator registry → simulated fingerprinting → simulated public-platform monitoring → suspicious-content discovery → registry comparison + conceptual AI analysis → authenticity/risk classification → incident response → insurance eligibility assessment.

## Prototype constraints

- This is a hackathon demonstration prototype.
- Deepfake model outputs are simulated and deterministic.
- Monitoring findings are local seeded data, not live scraping.
- Fingerprints, face matches, and voice matches are simulated.
- Takedown and sponsor-notification actions are workflow demonstrations only.
- The strongest positive claim status is `ELIGIBLE_FOR_REVIEW`.
- Never represent a claim as automatically approved or paid.
- Do not silently replace the agreed workflow with a generic detector.
- Keep all mock-service boundaries realistic enough that they can later be replaced.

## Valid classifications

- `AUTHENTIC`
- `UNAUTHORIZED_REUPLOAD`
- `SUSPICIOUS`
- `LIKELY_DEEPFAKE`

## Valid risk levels

- `LOW`
- `MEDIUM`
- `HIGH`
- `CRITICAL`

## Technical direction

- Frontend: Next.js App Router, TypeScript, Tailwind CSS, Lucide icons.
- Backend: FastAPI, Python, Pydantic.
- Data: local JSON and deterministic in-memory demo state.
- No database, authentication, cloud storage, crawler, or real ML inference in the initial prototype.

## Working method

Before editing:

1. Inspect existing files and current behavior.
2. State the smallest coherent change.
3. Identify files to be modified.

After editing:

1. Run relevant tests and type checks.
2. Report exact commands and results.
3. List changed files.
4. Document unresolved issues honestly.
5. Avoid unrelated refactors.
