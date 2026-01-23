<#
Publish all packages under the `packages/` directory to npm.
This script prompts for an npm Automation token (with publish + bypass 2FA), writes a temporary ~/.npmrc,
runs `npm publish --access public` in each package folder, and removes the .npmrc when finished.

USAGE: Run from the repo root (C:\Users\PC\Downloads\volt-core):
  powershell -ExecutionPolicy Bypass -File .\scripts\publish-all.ps1

SECURITY: The token is written temporarily to your user .npmrc and deleted at the end. Do NOT paste tokens in public chats.
#>

# Prompt for token (user types/pastes it; keep it private)
$token = Read-Host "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"
if ([string]::IsNullOrWhiteSpace($token)) {
    Write-Host "No token provided; aborting." -ForegroundColor Red
    exit 2
}

$npmrcPath = Join-Path $env:USERPROFILE ".npmrc"
"//registry.npmjs.org/:_authToken=$token" | Out-File -Encoding ascii -FilePath $npmrcPath
Write-Host "Wrote temporary .npmrc to $npmrcPath" -ForegroundColor Cyan

$repoRoot = (Get-Location).Path
$packagesDir = Join-Path $repoRoot "packages"
if (-not (Test-Path $packagesDir)) {
    Write-Host "No packages directory found at $packagesDir" -ForegroundColor Red
    Remove-Item $npmrcPath -ErrorAction SilentlyContinue
    exit 3
}

$failed = @()

Get-ChildItem -Path $packagesDir -Directory | ForEach-Object {
    $pkgPath = $_.FullName
    $pkgName = $_.Name
    
    # Skip web package (volt-core@1.1.0 already published)
    if ($pkgName -eq "web") {
        Write-Host "\n== Skipping web (volt-core@1.1.0 already published) ==" -ForegroundColor Yellow
        return
    }
    
    # Skip web-pro if it has no package.json
    if ($pkgName -eq "web-pro" -and -not (Test-Path (Join-Path $pkgPath "package.json"))) {
        Write-Host "\n== Skipping web-pro (no package.json found) ==" -ForegroundColor Cyan
        return
    }
    
    Write-Host "\n== Publishing package in: $pkgPath ==" -ForegroundColor Yellow
    Push-Location $pkgPath
    try {
        # use --access public for scoped packages; for unscoped this is ignored
        npm publish --access public
        if ($LASTEXITCODE -ne 0) {
            Write-Host "Publish returned non-zero exit code for $pkgPath" -ForegroundColor Red
            $failed += $pkgPath
        } else {
            Write-Host "Published: $pkgPath" -ForegroundColor Green
        }
    } catch {
        Write-Host "Exception publishing ${pkgPath}: $_" -ForegroundColor Red
        $failed += $pkgPath
    }
    Pop-Location
}

# Cleanup
Remove-Item $npmrcPath -ErrorAction SilentlyContinue
Write-Host "Removed temporary .npmrc" -ForegroundColor Cyan

if ($failed.Count -gt 0) {
    Write-Host "\nSome publishes failed:" -ForegroundColor Yellow
    $failed | ForEach-Object { Write-Host $_ }
    exit 1
} else {
    Write-Host "\nAll publishes completed successfully." -ForegroundColor Green
    exit 0
}
