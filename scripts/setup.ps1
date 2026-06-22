$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $PSScriptRoot

function Assert-LastExitCode {
    param([string]$Step)
    if ($LASTEXITCODE -ne 0) {
        throw "$Step failed with exit code $LASTEXITCODE."
    }
}

Write-Host "Setting up CreatorTrust Shield..." -ForegroundColor Cyan

if (-not (Get-Command python -ErrorAction SilentlyContinue)) {
    throw "Python was not found on PATH. Install Python 3.11+ and reopen PowerShell."
}
if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
    throw "Node.js was not found on PATH. Install a current Node.js LTS release and reopen PowerShell."
}
if (-not (Get-Command npm -ErrorAction SilentlyContinue)) {
    throw "npm was not found on PATH. Reinstall Node.js and reopen PowerShell."
}

Push-Location "$Root\services\api"
try {
    if (-not (Test-Path ".venv")) {
        python -m venv .venv
        Assert-LastExitCode "Creating the Python virtual environment"
    }

    & ".\.venv\Scripts\python.exe" -m pip install --upgrade pip
    Assert-LastExitCode "Upgrading pip"

    & ".\.venv\Scripts\python.exe" -m pip install -r requirements.txt
    Assert-LastExitCode "Installing backend dependencies"
}
finally {
    Pop-Location
}

Push-Location "$Root\apps\web"
try {
    npm ci --registry=https://registry.npmjs.org/
    Assert-LastExitCode "Installing frontend dependencies"
}
finally {
    Pop-Location
}

Write-Host "Setup complete. Run ./scripts/dev.ps1" -ForegroundColor Green
