param(
  [switch]$Enforce,
  [switch]$IncludeH5
)

$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $PSScriptRoot
$apiRoot = Join-Path $root "work\zhongcheng-wenshang-api"
$miniappRoot = Join-Path $root "work\zhongcheng-wenshang-miniapp"
$demoRoot = Join-Path $root "work\zhongcheng-wenshang-demo"

function Invoke-Step {
  param(
    [string]$Name,
    [string]$WorkingDirectory,
    [scriptblock]$Command
  )

  Write-Host ""
  Write-Host "==> $Name"
  Push-Location $WorkingDirectory
  try {
    & $Command
  } finally {
    Pop-Location
  }
}

Invoke-Step "API tests and static verification" $apiRoot {
  npm.cmd run verify
}

Invoke-Step "API container handoff gate" $apiRoot {
  npm.cmd run verify:container-handoff
}

Invoke-Step "API trial compose gate" $apiRoot {
  npm.cmd run verify:trial-compose
}

Invoke-Step "API database handoff gate" $apiRoot {
  npm.cmd run verify:database-handoff
}

Invoke-Step "API contract collection gate" $apiRoot {
  npm.cmd run verify:api-contract
}

Invoke-Step "WeChat login chain gate" $apiRoot {
  npm.cmd run verify:wechat-login-chain
}

Invoke-Step "API observability handoff gate" $apiRoot {
  npm.cmd run verify:observability-handoff
}

Invoke-Step "HTTP security headers gate" $apiRoot {
  npm.cmd run verify:http-security-headers
}

Invoke-Step "Trial config handoff gate" $apiRoot {
  npm.cmd run verify:trial-config-handoff
}

Invoke-Step "Trial env file gate" $apiRoot {
  npm.cmd run verify:trial-env-file
}

Invoke-Step "Backup restore drill gate" $apiRoot {
  npm.cmd run verify:backup-restore-drill
}

Invoke-Step "Backup restore evidence pack gate" $apiRoot {
  npm.cmd run verify:backup-restore-evidence-pack
}

Invoke-Step "Migration rollback runbook gate" $apiRoot {
  npm.cmd run verify:migration-rollback-runbook
}

Invoke-Step "Miniapp scaffold verification" $miniappRoot {
  node .\scripts\verify-miniapp.mjs
}

Invoke-Step "Miniapp API flow gate" $miniappRoot {
  node .\scripts\verify-miniapp-api-flow-gate.mjs
}

Invoke-Step "Miniapp API contract alignment gate" $miniappRoot {
  node .\scripts\verify-miniapp-api-contract-alignment.mjs
}

Invoke-Step "Mock fallback boundary gate" $miniappRoot {
  node .\scripts\verify-mock-fallback-boundary.mjs
}

Invoke-Step "Dev login boundary gate" $miniappRoot {
  node .\scripts\verify-dev-login-boundary.mjs
}

Invoke-Step "Operations rehearsal gate" $miniappRoot {
  node .\scripts\verify-operations-rehearsal.mjs
}

Invoke-Step "Compliance copy guard" $miniappRoot {
  node .\scripts\verify-compliance-copy-guard.mjs
}

Invoke-Step "External blocker dependency map" $miniappRoot {
  node .\scripts\verify-external-blocker-dependency-map.mjs
}

Invoke-Step "First event SOP pack gate" $miniappRoot {
  node .\scripts\verify-first-event-sop-pack.mjs
}

Invoke-Step "Operations first-event runbook gate" $miniappRoot {
  node .\scripts\verify-operations-first-event-runbook.mjs
}

Invoke-Step "Operations evidence sequence gate" $miniappRoot {
  node .\scripts\verify-operations-evidence-sequence.mjs
}

Invoke-Step "Repository secret redaction guard" $miniappRoot {
  node .\scripts\verify-repository-secret-redaction-guard.mjs
}

Invoke-Step "Pilot metrics evidence gate" $miniappRoot {
  node .\scripts\verify-pilot-metrics-evidence.mjs
}

Invoke-Step "Pilot metrics runbook gate" $miniappRoot {
  node .\scripts\verify-pilot-metrics-runbook.mjs
}

Invoke-Step "Data protection runbook gate" $miniappRoot {
  node .\scripts\verify-data-protection-runbook.mjs
}

Invoke-Step "WeChat platform runbook gate" $miniappRoot {
  node .\scripts\verify-wechat-platform-runbook.mjs
}

Invoke-Step "WeChat screenshot manifest gate" $miniappRoot {
  node .\scripts\verify-wechat-screenshot-manifest.mjs
}

Invoke-Step "Legal/privacy wording pack gate" $miniappRoot {
  node .\scripts\verify-legal-privacy-wording-pack.mjs
}

Invoke-Step "Legal/privacy sequence gate" $miniappRoot {
  node .\scripts\verify-legal-privacy-sequence.mjs
}

Invoke-Step "Remote repository handoff runbook gate" $miniappRoot {
  node .\scripts\verify-remote-repository-handoff-runbook.mjs
}

Invoke-Step "Owner decision runbook gate" $miniappRoot {
  node .\scripts\verify-owner-decision-runbook.mjs
}

Invoke-Step "Business decision sequence gate" $miniappRoot {
  node .\scripts\verify-business-decision-sequence.mjs
}

Invoke-Step "Technical deployment runbook gate" $miniappRoot {
  node .\scripts\verify-technical-deployment-runbook.mjs
}

Invoke-Step "Technical evidence sequence gate" $miniappRoot {
  node .\scripts\verify-technical-evidence-sequence.mjs
}

Invoke-Step "Accepted evidence template pack gate" $miniappRoot {
  node .\scripts\verify-accepted-evidence-template-pack.mjs
}

Invoke-Step "First pilot resource request gate" $miniappRoot {
  node .\scripts\verify-first-pilot-resource-request.mjs
}

Invoke-Step "Owner evidence workbench gate" $miniappRoot {
  node .\scripts\verify-owner-evidence-workbench.mjs
}

Invoke-Step "Owner evidence task board gate" $miniappRoot {
  node .\scripts\verify-owner-evidence-task-board.mjs
}

Invoke-Step "Owner evidence packet map gate" $miniappRoot {
  node .\scripts\verify-owner-evidence-packet-map.mjs
}

Invoke-Step "Evidence intake checklist gate" $miniappRoot {
  node .\scripts\verify-evidence-intake-checklist.mjs
}

Invoke-Step "Source control readiness gate" $miniappRoot {
  node .\scripts\verify-source-control-readiness.mjs
}

Invoke-Step "Remote repository evidence gate" $miniappRoot {
  node .\scripts\verify-remote-repository-evidence.mjs
}

Invoke-Step "WeChat platform evidence gate" $miniappRoot {
  node .\scripts\verify-wechat-platform-evidence.mjs
}

Invoke-Step "Data protection evidence gate" $miniappRoot {
  node .\scripts\verify-data-protection-evidence.mjs
}

Invoke-Step "CI readiness gate" $miniappRoot {
  node .\scripts\verify-ci-readiness.mjs
}

Invoke-Step "Release provenance report" $miniappRoot {
  node .\scripts\release-provenance-report.mjs
}

Invoke-Step "Unified trial gate" $miniappRoot {
  if ($Enforce) {
    node .\scripts\run-trial-gates.mjs --enforce
  } else {
    node .\scripts\run-trial-gates.mjs
  }
}

Invoke-Step "Project status dashboard" $miniappRoot {
  node .\scripts\project-status-dashboard.mjs
}

if ($IncludeH5) {
  Invoke-Step "H5 prototype verification" $demoRoot {
    npm.cmd run verify
  }
}

Write-Host ""
Write-Host "Verification entrypoint finished."
Write-Host "Expected current product label remains NOT_READY_FOR_REAL_PILOT until real external evidence exists."
