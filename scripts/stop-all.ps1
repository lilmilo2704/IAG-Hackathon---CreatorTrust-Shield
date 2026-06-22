[CmdletBinding(SupportsShouldProcess)]
param(
    [int[]]$Ports = @(3000, 8000)
)

$ErrorActionPreference = "Stop"
$stoppedAny = $false

foreach ($port in $Ports) {
    $connections = Get-NetTCPConnection -State Listen -LocalPort $port -ErrorAction SilentlyContinue

    $processIds = $connections |
        Select-Object -ExpandProperty OwningProcess -Unique

    if (-not $processIds) {
        Write-Host "Nothing is listening on port $port." -ForegroundColor DarkGray
        continue
    }

    foreach ($processId in $processIds) {
        $process = Get-Process -Id $processId -ErrorAction SilentlyContinue

        if ($null -eq $process) {
            continue
        }

        $target = "$($process.ProcessName) (PID $processId) on port $port"

        if ($PSCmdlet.ShouldProcess($target, "Stop process")) {
            Stop-Process -Id $processId -Force
            Write-Host "Stopped $target" -ForegroundColor Green
            $stoppedAny = $true
        }
    }
}

if (-not $stoppedAny) {
    Write-Host "No CreatorTrust development server processes were stopped." -ForegroundColor Yellow
}
