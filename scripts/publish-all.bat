@echo off
REM Publish all packages under packages\ by prompting for an NPM automation token.
REM Usage: run from repo root: scripts\publish-all.bat
setlocal
set /p NPM_TOKEN=Enter NPM Automation token (will not be stored permanently): 




endlocalecho Removed temporary .npmrc
nif %FAILED%==1 (
necho Some publishes failed. & exit /b 1
n) else (
necho All publishes succeeded. & exit /b 0
n)set FAILED=0
nfor /D %%d in (packages\*) do (
n  echo Publishing %%d
n  pushd %%d
n  npm publish --access public
n  if errorlevel 1 (
n    echo Publish failed in %%d
n    set FAILED=1
n  ) else (
n    echo Published %%d
n  )
n  popd
n)
ndel "%USERPROFILE%\.npmrc"necho //registry.npmjs.org/:_authToken=%NPM_TOKEN% > "%USERPROFILE%\.npmrc"
necho Wrote temporary .npmrc to %USERPROFILE%\.npmrc
necho.