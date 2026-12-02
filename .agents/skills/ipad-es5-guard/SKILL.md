---
name: ipad-es5-guard
description: >-
  Use this skill whenever editing, reviewing, or debugging static/ipad.html
  (the vintage iPad 2/3 iOS 9.3.6 Safari kiosk UI) to enforce strict Pure ES5
  JavaScript and legacy WebKit CSS compatibility.
---

# Vintage iPad (iOS 9.3.6 WebKit) ES5 Guard

`static/ipad.html` runs on iOS 9.3.6 Safari (legacy WebKit). A single ES6+ token causes the entire `<script>` block to fail silently with a syntax error, leaving the kiosk frozen.

## Hard Constraints

- **JavaScript (Pure ES5 only):**
  - Use `var` and `function () {}`.
  - Use `XMLHttpRequest` for API calls (never `fetch()`).
  - Never use `let`, `const`, arrow functions (`=>`), template literals (`` `...` ``), `Promise`, `async`/`await`, optional chaining (`?.`), nullish coalescing (`??`), `class`, `for...of`, default parameters, or spread/rest (`...`).
- **CSS (iOS 9.3.6 WebKit):**
  - Never use CSS Grid (`display: grid`), flexbox `gap` / `row-gap` / `column-gap`, CSS custom properties (`var(--...)`), or `backdrop-filter`.
  - Use `-webkit-` prefixes where legacy WebKit requires them (`-webkit-flex`, `-webkit-transform`, `-webkit-transition`).
- **Asset Paths:**
  - Never reference `/static/...` in `href`, `src`, or `url(...)` inside `static/ipad.html` (verified by `tests/test_fridge_logic.py`).

## Steps

1. Make targeted edits in `static/ipad.html` following the ES5 and legacy WebKit rules above.
2. Run the automated ES5 & legacy CSS validator:
   ```powershell
   python .agents/skills/ipad-es5-guard/scripts/check_ipad_es5.py
   ```
   Script: [check_ipad_es5.py](./scripts/check_ipad_es5.py)
3. Run the unit tests covering `/ipad.html` and asset paths:
   ```powershell
   pytest -v tests/test_fridge_logic.py tests/test_api_endpoints.py
   ```

## Verification

- `check_ipad_es5.py` must exit with code `0` (`OK: static/ipad.html passed ES5 & legacy WebKit checks`).
- All `pytest` checks must pass with zero failures.
