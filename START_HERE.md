# Start Here

## 1. Extract and open the repository

Open the extracted `creatortrust-shield-starter` folder in VS Code or start Codex from its root.

## 2. Install dependencies

Windows PowerShell:

```powershell
Set-ExecutionPolicy -Scope Process Bypass
./scripts/setup.ps1
```

## 3. Run both applications

```powershell
./scripts/dev.ps1
```

Open:

- Prototype: http://localhost:3000
- API documentation: http://localhost:8000/docs

## 4. Demonstrate the vertical slice

```text
Registry
→ Monitoring
→ Run monitoring scan
→ Fake crypto sponsorship
→ Run CreatorTrust analysis
→ Open incident response
→ Complete mitigation actions
→ Claim assessment
```

## 5. Continue with Codex

Give Codex the first prompt in `docs/CODEX_PROMPTS.md`.

The repository-level `AGENTS.md` instructs Codex to preserve the confirmed workflow and prototype constraints.

## Frontend install recovery on Windows

If the frontend terminal says `'next' is not recognized`, the npm dependency installation did not complete. From the repository root, run:

```powershell
Set-ExecutionPolicy -Scope Process Bypass
./scripts/repair-web.ps1
./scripts/dev.ps1
```

The repair script deletes an incomplete `node_modules` directory, verifies the npm cache, and reinstalls from the public npm registry.
