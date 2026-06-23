# CreatorTrust Shield - Codex Instructions

## Read First

Before changing code, read:

1. `docs/PROJECT_CONTEXT.md`
2. `docs/PROTOTYPE_SCOPE.md`
3. `docs/API_CONTRACTS.md`
4. This file

## Product Invariant

CreatorTrust Shield is not a standalone "upload a video and detect a deepfake" tool.

The prototype must preserve this workflow:

Creator registration -> trusted creator registry -> original-content upload and metadata registration -> simulated fingerprinting -> simulated public-platform monitoring -> suspicious-content discovery -> registry comparison + conceptual AI analysis -> authenticity/risk classification -> incident response and creator identity protection actions.

## Prototype Constraints

- This is a hackathon demonstration prototype.
- Deepfake model outputs are simulated and deterministic.
- Monitoring findings are local seeded data, not live scraping.
- Uploaded content is metadata-only demo state; no production file storage is implemented.
- Fingerprints, face matches, and voice matches are simulated.
- Takedown, sponsor-notification, and creator-advisory actions are workflow demonstrations only.
- Do not silently replace the agreed workflow with a generic detector.
- Keep all mock-service boundaries realistic enough that they can later be replaced.

## Valid Classifications

- `AUTHENTIC`
- `UNAUTHORIZED_REUPLOAD`
- `SUSPICIOUS`
- `LIKELY_DEEPFAKE`

## Valid Risk Levels

- `LOW`
- `MEDIUM`
- `HIGH`
- `CRITICAL`

## Technical Direction

- Frontend: Next.js App Router, TypeScript, Tailwind CSS, Lucide icons.
- Backend: FastAPI, Python, Pydantic.
- Data: local JSON and deterministic in-memory demo state.
- No database, authentication, cloud storage, crawler, payments, insurance claims, or real ML inference in the prototype.

## Working Method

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
