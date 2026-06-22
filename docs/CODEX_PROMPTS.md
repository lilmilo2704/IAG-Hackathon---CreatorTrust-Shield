# Recommended Codex Prompts

Use one bounded task per Codex session. Ask Codex to read `AGENTS.md` first.

## Prompt 1 — Verify the starter

```text
Read AGENTS.md and all files under docs/ before changing anything.
Inspect the repository and verify that the current starter pack can run.

Run or inspect:
- frontend type checking;
- frontend unit tests;
- frontend production build;
- backend tests;
- API/frontend contract consistency.

Fix only issues that prevent the starter from running. Do not add new product features.
Report exact commands, results, files changed, and unresolved issues.
```

## Prompt 2 — Polish the monitoring and analysis journey

```text
Read AGENTS.md and docs/PROJECT_CONTEXT.md.
Improve only the monitoring → analysis user journey.

Goals:
- polished scan progress;
- clearer finding cards;
- stronger separation of registry evidence and simulated AI evidence;
- accessible loading/error states;
- deterministic behavior preserved;
- no live crawling or real AI.

Inspect existing code before editing. Keep API contracts stable. Run tests and type checks afterward.
```

## Prompt 3 — Add creator onboarding as a demo-only workflow

```text
Read AGENTS.md and the project documentation.
Implement a demo creator-onboarding route without authentication or a database.

The flow should collect:
- creator identity;
- official accounts;
- approved sponsors;
- original media metadata.

On submission, display simulated fingerprint creation and then route to the registry.
Do not replace the seeded Maya Chen demo and do not implement real uploads or embeddings.
Use in-memory/local state only. Add tests and update documentation.
```

## Prompt 4 — Presentation hardening

```text
Read AGENTS.md and docs/DEMO_SCRIPT.md.
Harden the app for a five-minute live hackathon demo.

Add or improve:
- a reliable Reset Demo action;
- graceful backend-unavailable states;
- disabled duplicate actions;
- presentation-resolution responsiveness;
- concise prototype disclosure;
- no dead links;
- no random outputs.

Do not expand scope. Run all checks and produce a demo-readiness checklist.
```
