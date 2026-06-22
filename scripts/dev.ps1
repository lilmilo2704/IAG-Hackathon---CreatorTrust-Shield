$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $PSScriptRoot
$Python = "$Root\services\api\.venv\Scripts\python.exe"
$Next = "$Root\apps\web\node_modules\.bin\next.cmd"

if (-not (Test-Path $Python)) {
    throw "Backend environment is missing. Run ./scripts/setup.ps1 first."
}
if (-not (Test-Path $Next)) {
    throw "Frontend dependencies are missing. Run ./scripts/repair-web.ps1, then run this script again."
}

$ApiCommand = "Set-Location '$Root\services\api'; & '.\.venv\Scripts\python.exe' -m fastapi dev app/main.py --port 8000"
$WebCommand = "Set-Location '$Root\apps\web'; npm run dev"

Start-Process powershell -ArgumentList "-NoExit", "-Command", $ApiCommand
Start-Sleep -Seconds 2
Start-Process powershell -ArgumentList "-NoExit", "-Command", $WebCommand

Write-Host "Backend: http://localhost:8000/docs" -ForegroundColor Cyan
Write-Host "Frontend: http://localhost:3000" -ForegroundColor Cyan
