---
name: release
description: >-
  Use this skill when the user wants to prepare, bump, sync, or deploy a new
  release of SmartFridge-Telemetry-Kiosk (updating changelog.json, version.py,
  dashboards, READMEs, running tests, and optionally deploying to H96 Max).
---

# SmartFridge-Telemetry-Kiosk Release Procedure

`changelog.json` is the single source of truth for version metadata and rendered changelog cards.

## Steps

1. **Run the test suite first:**
   ```bash
   pytest -v
   ```
   Do not proceed with a release if any test fails.

2. **Check `static/ipad.html` for ES5 and legacy WebKit regressions:**
   Run the automated validator from the `ipad-es5-guard` skill:
   ```bash
   python .agents/skills/ipad-es5-guard/scripts/check_ipad_es5.py
   ```
   Do not proceed if any ES6+ or unsupported iOS 9.3.6 CSS issue is reported.

3. **Update `changelog.json`:**
   Add or refine the top entry in `changelog.json` with:
   - `"version"`: semantic version without leading `v` (e.g. `"3.13.0"`)
   - `"title"`: concise release title
   - `"date"`: `DD.MM.YYYY`
   - `"points"`: array of `{ "lead": "...", "desc": "..." }` objects

4. **Synchronize all project files:**
   - Sync from the updated `changelog.json`:
     ```bash
     python scripts/bump_version.py --sync
     ```
   - Or create + sync in one step:
     ```bash
     python scripts/bump_version.py <version> "<title>" "<DD.MM.YYYY>"
     ```
   - Add `--deploy` **only if the user explicitly asks** to push to H96 Max (`<H96_USER>@<H96_IP>:8022`). Note that `bump_version.py` also auto-deploys if H96 Max is reachable over SSH; warn the user before running if they do not want an immediate deploy.

5. **Verify the result:**
   - Run `git status` and `git diff --stat` to confirm expected files updated (`version.py`, `changelog.json`, `index.html`, `index.en.html`, `static/index.html`, `static/ipad.html`, `README.md`, `README.ru.md`) and no secrets (`config.json`, `*.db`) are staged.
   - Re-run `pytest -v` to confirm everything still passes.
   - Check that badge alt-text and badge URLs in `README.md` / `README.ru.md` match the new version.

6. **Commit, push, and publish GitHub Release:**
   - Commit the synced release files and push to `origin/main`.
   - Create the Git tag and GitHub Release so the **Releases** sidebar updates (always pass `--target main` or a full 40-char SHA, never a short SHA):
     ```bash
     gh release create v<version> --target main --title "PRO v<version> — <title>" --notes-file <notes.md> --latest
     ```
   - Verify both CI workflows (`Run Tests` and `Deploy GitHub Pages`) succeed via `gh run list --limit 4`.
