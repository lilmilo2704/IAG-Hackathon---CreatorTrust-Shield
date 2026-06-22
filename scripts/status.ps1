[CmdletBinding()]
param()

$targets = @(
    @{ Name = "Frontend"; Url = "http://localhost:3000" },
    @{ Name = "Backend"; Url = "http://localhost:8000/health" },
    @{ Name = "API docs"; Url = "http://localhost:8000/docs" }
)

foreach ($target in $targets) {
    try {
        $response = Invoke-WebRequest -Uri $target.Url -UseBasicParsing -TimeoutSec 5
        Write-Host "[UP]   $($target.Name): $($target.Url) (HTTP $($response.StatusCode))" -ForegroundColor Green
    }
    catch {
        Write-Host "[DOWN] $($target.Name): $($target.Url)" -ForegroundColor Red
    }
}
