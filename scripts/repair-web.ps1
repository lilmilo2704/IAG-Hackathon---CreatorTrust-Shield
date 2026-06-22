$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $PSScriptRoot
$WebRoot = "$Root\apps\web"

function Assert-LastExitCode {
    param([string]$Step)
    if ($LASTEXITCODE -ne 0) {
        throw "$Step failed with exit code $LASTEXITCODE."
    }
}

if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
    throw "Node.js was not found on PATH. Install a current Node.js LTS release and reopen PowerShell."
}
if (-not (Get-Command npm -ErrorAction SilentlyContinue)) {
    throw "npm was not found on PATH. Reinstall Node.js and reopen PowerShell."
}

Write-Host "Node: $(node --version)" -ForegroundColor DarkGray
Write-Host "npm:  $(npm --version)" -ForegroundColor DarkGray

Push-Location $WebRoot
try {
    if (Test-Path "node_modules") {
        Write-Host "Removing incomplete node_modules..." -ForegroundColor Yellow
        Remove-Item -Recurse -Force "node_modules"
    }

    Write-Host "Verifying npm cache..." -ForegroundColor Cyan
    npm cache verify
    Assert-LastExitCode "Verifying npm cache"

    Write-Host "Installing frontend dependencies from the public npm registry..." -ForegroundColor Cyan
    npm ci --registry=https://registry.npmjs.org/
    Assert-LastExitCode "Installing frontend dependencies"

    if (-not (Test-Path ".\node_modules\.bin\next.cmd")) {
        throw "npm completed without creating the Next.js executable."
    }

    Write-Host "Frontend dependencies repaired successfully." -ForegroundColor Green
    Write-Host "Run ./scripts/dev.ps1 from the repository root." -ForegroundColor Green
}
finally {
    Pop-Location
}
