@echo off
REM Quick script to push volt-core to GitHub

echo.
echo ===== VOLT-CORE GITHUB UPLOAD SCRIPT =====
echo.

REM Check if git is initialized
if not exist .git (
    echo Initializing git repository...
    git init
    git config user.name "Your Name"
    git config user.email "your.email@example.com"
    echo Git initialized!
    echo.
)

REM Show what will be committed
echo Checking files to be committed...
echo.
git add .
git status

echo.
echo ===== REVIEW THE FILES ABOVE =====
echo Make sure:
echo - node_modules/ is NOT listed
echo - dist/ and build/ are NOT listed
echo - .env files are NOT listed
echo - Only source code and config files are shown
echo.

set /p confirm="Does everything look correct? (yes/no): "
if /i not "%confirm%"=="yes" (
    echo Upload cancelled!
    exit /b 1
)

REM Create commit
echo.
echo Creating commit...
git commit -m "Initial commit: volt-core project"

REM Add remote
echo.
echo To add remote, enter your GitHub username (without quotes):
set /p username="GitHub username: "

if "%username%"=="" (
    echo Error: Username cannot be empty!
    exit /b 1
)

echo Adding remote repository...
git remote add origin https://github.com/%username%/volt-core.git

REM Set main branch and push
echo.
echo Setting up main branch and pushing...
git branch -M main
git push -u origin main

echo.
echo ===== SUCCESS! =====
echo Your repository is now on GitHub!
echo.
echo Repository URL: https://github.com/%username%/volt-core
echo.
echo Next time to push changes, just use:
echo   git add .
echo   git commit -m "Your message"
echo   git push
echo.
pause
