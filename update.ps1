# One command to refresh and publish the public JEE MAXXERS site.
#
#   .\update.ps1                      extract -> solved-pyq build -> audit -> build -> audit dist
#   .\update.ps1 -Commit              ... then commit and push
#   .\update.ps1 -Commit -Message "…" ... with your own commit message
#   .\update.ps1 -SkipExtract         skip the private-repo extract step
#
# Any failing step stops the run. Nothing is committed unless -Commit is given,
# and nothing is pushed unless every check above it passed.

[CmdletBinding()]
param(
  [switch]$Commit,
  [switch]$SkipExtract,
  [string]$Message = ""
)

$ErrorActionPreference = "Stop"
Set-Location -LiteralPath $PSScriptRoot

function Invoke-Step {
  param([string]$Name, [scriptblock]$Body)
  Write-Host ""
  Write-Host "==> $Name" -ForegroundColor Cyan
  & $Body
  if ($LASTEXITCODE -ne 0) {
    Write-Host "FAILED: $Name (exit $LASTEXITCODE)" -ForegroundColor Red
    exit 1
  }
}

# 1. Extract formulas, concepts and weightage from the private platform (read-only).
if ($SkipExtract) {
  Write-Host "==> skipping extract" -ForegroundColor DarkGray
} else {
  Invoke-Step "extract (private repo, read-only)" { node scripts/extract.mjs }
}

# 2. Rebuild the published solved-PYQ tree from the raw records + transcriptions.
#    Held questions are dropped at this step, so they can never reach a page.
Invoke-Step "solved-pyq build" { node scripts/solved-pyq/build.mjs }

# 3. Audit the repo before building anything.
Invoke-Step "audit (repo)" { node scripts/audit.mjs }

# 4. Static build.
Invoke-Step "astro build" { npx astro build }

# 5. Audit the built output — this is the gate that matters.
Invoke-Step "audit (dist)" { node scripts/audit.mjs --dist }

# 6. No KaTeX render errors anywhere in the output.
Write-Host ""
Write-Host "==> katex check" -ForegroundColor Cyan
$katex = @(Select-String -Path "dist\*" -Pattern "katex-error" -SimpleMatch -List -Recurse -ErrorAction SilentlyContinue)
if ($katex.Count -gt 0) {
  Write-Host "FAILED: katex-error found in $($katex.Count) file(s):" -ForegroundColor Red
  $katex | ForEach-Object { Write-Host "  $($_.Path)" }
  exit 1
}
Write-Host "    no katex errors"

# 7. Commit and push, only if asked.
if (-not $Commit) {
  Write-Host ""
  Write-Host "All checks passed. Re-run with -Commit to publish." -ForegroundColor Green
  exit 0
}

Write-Host ""
Write-Host "==> commit and push" -ForegroundColor Cyan

# Identity stays local to this repo; never touch the global config.
git config user.name  "JEE MAXXERS" | Out-Null
git config user.email "364752399+JEEmaxxers@users.noreply.github.com" | Out-Null

git add -A
$staged = git diff --cached --name-only
if (-not $staged) {
  Write-Host "    nothing to commit"
  exit 0
}

if (-not $Message) {
  $n = ($staged | Measure-Object).Count
  $Message = "Site update ($n file(s))"
}

git commit -q -m $Message
if ($LASTEXITCODE -ne 0) { Write-Host "FAILED: git commit" -ForegroundColor Red; exit 1 }

git push -q
if ($LASTEXITCODE -ne 0) { Write-Host "FAILED: git push" -ForegroundColor Red; exit 1 }

git log --oneline -1
Write-Host ""
Write-Host "Published." -ForegroundColor Green
