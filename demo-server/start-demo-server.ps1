$ErrorActionPreference = "Stop"

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
Push-Location $ScriptDir
try {
  if (-not (Test-Path (Join-Path $ScriptDir "node_modules"))) {
    Write-Host "Bagimliliklar kuruluyor (npm install --omit=dev)..."
    npm install --omit=dev
    if ($LASTEXITCODE -ne 0) {
      Write-Error "npm install basarisiz oldu."
      exit $LASTEXITCODE
    }
  }

  if (-not (Test-Path (Join-Path $ScriptDir ".env"))) {
    Write-Warning "demo-server\.env bulunamadi. MySQL kaydi icin once .\demo-server\setup-mysql.ps1 calistirin."
  }

  Write-Host "KORVEN vitrin sitesi ve demo talep API aciliyor: http://127.0.0.1:4173/#demo"
  node server.mjs
} finally {
  Pop-Location
}
