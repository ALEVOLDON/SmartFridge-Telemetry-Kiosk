# SmartFridge-Telemetry-Kiosk (`Samsung_RT34MB_Monitor`) — Agent Guidelines

## Project Architecture
- `auto_monitor.py` — 24/7 Flask REST API (`:8088`) and telemetry collector (TinyTuya LAN Direct + Tuya Cloud OpenAPI fallback, SQLite storage in `fridge_data.db`).
- `fridge_logic.py` — Pure telemetry classification, Duty Cycle (КРВ), blackout thermal inertia, and LAN helper logic (unit-tested).
- `telegram_bot.py` — Interactive Telegram bot & watchdog alerts.
- `typesafe_ai.py` — System 1 fast deterministic NLP & wear-estimation engine (zero external deps).
- `gemini_ai.py` — System 2 Google Gemini Flash consultant.
- `static/index.html`, `static/js/dashboard.js`, `static/js/analytics.js`, `static/css/dashboard.css` — Modern responsive web dashboard.
- `static/ipad.html` — Vintage iPad 2/3 kiosk UI (iOS 9.3.6 Safari / legacy WebKit).
- `index.html`, `index.en.html` — GitHub Pages landing & demo pages.
- `changelog.json` + `scripts/bump_version.py` — Single source of truth for versioning and changelog sync.

## Mandatory Hardware & Telemetry Facts
Strictly follow these physical system facts when diagnosing issues or editing logic:

1. **Power Chain Topology (Live Status since 02.11.2026):**
   - **Current active chain:** `Mains 220V (drops to 170-175V)` -> `Defender 3m cable` -> `RUCELF SRW-16A Relay` -> `Voltage Stabilizer` -> `Samsung RT34MB Fridge` (direct).
   - **Tuya Smart Plug (`<TUYA_PLUG_IP>`):** **Temporarily removed from chain** due to abnormally low mains (170V) and stabilizer step noise causing BL0942 UART latch-up. The plug is healthy and will return once mains voltage stabilizes — do NOT recommend replacing it.
   - **Standard full chain:** `Mains` -> `Defender 3m` -> `RUCELF Relay` -> `Stabilizer` -> `Tuya Plug` -> `Fridge`.

2. **RUCELF SRW-16A Relay Settings:**
   - `H = 255 V` (overvoltage cutoff).
   - `L = 150 V` (**Correct setting** because the voltage stabilizer sits *after* the relay and handles 150–250V input. Never advise raising `L` to 180V+ unless the stabilizer is removed).
   - `S = 300 s` (5-minute compressor restart delay).

3. **Fridge Electromechanics (Samsung RT34MB):**
   - 100% electromechanical — **no digital control boards or microcontrollers**.
   - Compressor: `Samsung SK170K-T1U TS1` (200–220V, 0.70A, LRA 5.8A, R-134a 160g).
   - Thermostat: `PFN-C174S-03EB-1`.
   - Defrost Timer: `TMDEX09UC1` (every 8–10h of cooling for 15–25 min).

4. **Telemetry Signatures:**
   - **Cooling (Compressor):** 130–145 W, 0.85–1.05 A, cos(phi) ~ 0.60–0.75 (inductive).
   - **Defrost (No Frost Heater):** 155–170 W (flat ~169 W), ~0.73 A, cos(phi) ~ 1.00 (purely resistive). Compressor is off and silent during defrost by design.
   - **Idle:** 0 W, 0 A.

5. **24/7 Server Infrastructure (H96 Max):**
   - Host: Android TV Box H96 Max (`<H96_USER>@<H96_IP>` from local `lan.env`, SSH port `8022`, HTTP `:8088`), Termux + Termux:Boot (`scripts/h96_start_fridge.sh`).
   - If `config.json` is corrupted after a hard blackout, restore via ADB: `adb -s <H96_IP>:5555 push config.json /sdcard/` and copy with `su 0` into the Termux project directory.

## Engineering & Safety Rules
- **Vintage iPad ES5 Rule (CRITICAL):** `static/ipad.html` MUST stay 100% Pure ES5 for iOS 9.3.6 WebKit. Never use `let`, `const`, arrow functions (`=>`), template literals, `fetch()`, `Promise`, `async/await`, optional chaining (`?.`), or modern CSS Grid/flex-gap in `static/ipad.html`. Use `var`, `function () {}`, and `XMLHttpRequest`.
- **Versioning Rule:** Never manually edit version badges or changelog HTML across multiple files. Update `changelog.json` and run `python scripts/bump_version.py --sync` (see the `release` skill).
- **Secrets & Privacy Rule:** Never commit, print, or overwrite real credentials in `config.json`, `.env`, `lan.env`, or `fridge_data.db`. Use `config.example.json` and `lan.env.example` for schema changes. For maximum repository privacy, never hardcode personal LAN IP addresses or Termux usernames in new docs, rules, skills, or hooks — use placeholders (`<H96_USER>`, `<H96_IP>`, `<TUYA_PLUG_IP>`) referencing local `lan.env`.
- **Verification Rule:** After any Python code change, run `pytest -v` and confirm all tests pass before finishing.
