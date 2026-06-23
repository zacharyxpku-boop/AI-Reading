Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $PSScriptRoot
Set-Location $root

Write-Host "== Zhongcheng Wenshang verification =="

Write-Host "1/3 npm run build"
npm.cmd run build

Write-Host "2/3 npm run lint"
npm.cmd run lint

Write-Host "3/3 Playwright key-path check"
try {
  $response = Invoke-WebRequest -Uri "http://127.0.0.1:5173" -UseBasicParsing -TimeoutSec 2
  if ($response.StatusCode -ne 200) {
    throw "Dev server returned $($response.StatusCode)"
  }
  node scripts\visual-check.mjs
}
catch {
  Write-Host "Dev server is not available on http://127.0.0.1:5173."
  Write-Host "Start it with: npm.cmd run dev"
  throw
}

Write-Host "Verification passed."

