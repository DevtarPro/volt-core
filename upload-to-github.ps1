#!/usr/bin/env pwsh
# Quick script to push volt-core to GitHub

Write-Host ""
Write-Host "===== VOLT-CORE GITHUB UPLOAD SCRIPT =====" -ForegroundColor Cyan
Write-Host ""

# Check if git is initialized
if (-not (Test-Path .git)) {
    Write-Host "Initializing git repository..." -ForegroundColor Yellow
    git init
    git config user.name "Your Name"
    git config user.email "your.email@example.com"
    Write-Host "Git initialized!" -ForegroundColor Green
    Write-Host ""
}

# Show what will be committed
Write-Host "Checking files to be committed..." -ForegroundColor Yellow
Write-Host ""
git add .
git status

Write-Host ""
Write-Host "===== REVIEW THE FILES ABOVE =====" -ForegroundColor Cyan
Write-Host "Make sure:" -ForegroundColor White
Write-Host "  ✓ node_modules/ is NOT listed" -ForegroundColor Gray
Write-Host "  ✓ dist/ and build/ are NOT listed" -ForegroundColor Gray
Write-Host "  ✓ .env files are NOT listed" -ForegroundColor Gray
Write-Host "  ✓ Only source code and config files are shown" -ForegroundColor Gray
Write-Host ""

$confirm = Read-Host "Does everything look correct? (yes/no)"
if ($confirm -ne "yes" -and $confirm -ne "y") {
    Write-Host "Upload cancelled!" -ForegroundColor Red
    exit 1
}

# Create commit
Write-Host ""
Write-Host "Creating commit..." -ForegroundColor Yellow
git commit -m "Initial commit: volt-core project"

# Add remote
Write-Host ""
Write-Host "To add remote, enter your GitHub username:" -ForegroundColor Yellow
$username = Read-Host "GitHub username"

if ([string]::IsNullOrWhiteSpace($username)) {
    Write-Host "Error: Username cannot be empty!" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "Adding remote repository..." -ForegroundColor Yellow
git remote add origin "https://github.com/$username/volt-core.git"

# Set main branch and push
Write-Host ""
Write-Host "Setting up main branch and pushing..." -ForegroundColor Yellow
git branch -M main
git push -u origin main

Write-Host ""
Write-Host "===== SUCCESS! =====" -ForegroundColor Green
Write-Host "Your repository is now on GitHub!" -ForegroundColor Green
Write-Host ""
Write-Host "Repository URL: https://github.com/$username/volt-core" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next time to push changes, just use:" -ForegroundColor White
Write-Host "  git add ." -ForegroundColor Gray
Write-Host "  git commit -m ""Your message""" -ForegroundColor Gray
Write-Host "  git push" -ForegroundColor Gray
Write-Host ""

Read-Host "Press Enter to exit"
