[CmdletBinding()]
param(
    [switch]$OpenBrowser
)

$ErrorActionPreference = "Stop"

function ConvertTo-EncodedPowerShellCommand {
    param([Parameter(Mandatory)][string]$Command)

    return [Convert]::ToBase64String(
        [Text.Encoding]::Unicode.GetBytes($Command)
    )
}

function Test-PortListening {
    param([Parameter(Mandatory)][int]$Port)

    $connection = Get-NetTCPConnection -State Listen -LocalPort $Port -ErrorAction SilentlyContinue |
        Select-Object -First 1

    return $null -ne $connection
}

$projectRoot = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path
$backendDir = Join-Path $projectRoot "services\api"
$frontendDir = Join-Path $projectRoot "apps\web"
$backendPython = Join-Path $backendDir ".venv\Scripts\python.exe"
$frontendNext = Join-Path $frontendDir "node_modules\.bin\next.cmd"

if (-not (Test-Path -LiteralPath $backendPython)) {
    throw "Backend virtual environment was not found at: $backendPython`nCreate it and install requirements first."
}

if (-not (Test-Path -LiteralPath $frontendNext)) {
    throw "Frontend dependencies were not found at: $frontendNext`nRun npm install inside apps\web first."
}

if (-not (Get-Command "npm.cmd" -ErrorAction SilentlyContinue)) {
    throw "npm.cmd was not found. Install Node.js and ensure npm is available in PATH."
}

$backendStarted = $false
$frontendStarted = $false

if (Test-PortListening -Port 8000) {
    Write-Host "Backend is already listening on http://localhost:8000" -ForegroundColor Yellow
}
else {
    $backendCommand = @"
`$Host.UI.RawUI.WindowTitle = 'CreatorTrust API'
Set-Location -LiteralPath '$($backendDir.Replace("'", "''"))'
& '$($backendPython.Replace("'", "''"))' -m fastapi dev app/main.py --port 8000
"@

    $backendStartArgs = @{
        FilePath = "powershell.exe"
        WorkingDirectory = $backendDir
        ArgumentList = @(
            "-NoExit",
            "-ExecutionPolicy", "Bypass",
            "-EncodedCommand", (ConvertTo-EncodedPowerShellCommand $backendCommand)
        )
    }

    Start-Process @backendStartArgs | Out-Null

    $backendStarted = $true
    Write-Host "Started backend at http://localhost:8000" -ForegroundColor Green
}

if (Test-PortListening -Port 3000) {
    Write-Host "Frontend is already listening on http://localhost:3000" -ForegroundColor Yellow
}
else {
    $frontendCommand = @"
`$Host.UI.RawUI.WindowTitle = 'CreatorTrust Web'
Set-Location -LiteralPath '$($frontendDir.Replace("'", "''"))'
npm.cmd run dev
"@

    $frontendStartArgs = @{
        FilePath = "powershell.exe"
        WorkingDirectory = $frontendDir
        ArgumentList = @(
            "-NoExit",
            "-ExecutionPolicy", "Bypass",
            "-EncodedCommand", (ConvertTo-EncodedPowerShellCommand $frontendCommand)
        )
    }

    Start-Process @frontendStartArgs | Out-Null

    $frontendStarted = $true
    Write-Host "Started frontend at http://localhost:3000" -ForegroundColor Green
}

if ($backendStarted -or $frontendStarted) {
    Write-Host "Waiting briefly for the development servers..." -ForegroundColor Cyan
    Start-Sleep -Seconds 3
}

Write-Host ""
Write-Host "CreatorTrust Shield" -ForegroundColor Cyan
Write-Host "Frontend: http://localhost:3000"
Write-Host "API docs: http://localhost:8000/docs"

if ($OpenBrowser) {
    Start-Process "http://localhost:3000"
}
