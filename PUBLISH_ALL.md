Publish All Packages

Overview
- `scripts/publish-all.ps1` — PowerShell script that prompts for an npm Automation token, writes a temporary `~/.npmrc`, publishes every package under `packages/`, and deletes the `.npmrc`.
- `scripts/publish-all.bat` — Windows batch version that does the same.

Before you run
1. Revoke any leaked token immediately: https://www.npmjs.com/settings/access-tokens
2. Create a new npm Automation (granular) token with publish permission and `Bypass 2FA` (for CI-friendly publishing).
3. Ensure you own or have permission to publish each package name/scope. Scoped packages like `@volt-core/*` require you to own the `volt-core` org or be added as a member.

Usage (PowerShell)
```powershell
# run from repo root
powershell -ExecutionPolicy Bypass -File .\scripts\publish-all.ps1
# follow the prompt and paste your Automation token (keep it private)
```

Usage (CMD)
```cmd
# run from repo root
scripts\publish-all.bat
# follow the prompt and paste your Automation token (keep it private)
```

Notes
- The scripts write a temporary `~/.npmrc` with the token and remove it afterwards. If the process fails, check and manually delete `~/.npmrc`.
- If a package publish fails because of scope/permission, either change the package name/scope in `packages/*/package.json` or set up the proper npm organization membership.
- For automated CI publishing, add your token to GitHub Secrets as `NPM_TOKEN` and use a GitHub Actions workflow that writes `//registry.npmjs.org/:_authToken=${{ secrets.NPM_TOKEN }}` to `~/.npmrc` at runtime.
