#!/usr/bin/env python3
"""PostToolUse hook: validate static/ipad.html for Pure ES5 & iOS 9.3.6 CSS right after edits."""

import importlib.util
import json
import os
import sys


def main() -> int:
    try:
        raw = sys.stdin.read()
        data = json.loads(raw) if raw.strip() else {}
    except Exception:
        sys.stdout.write("{}")
        return 0

    tool_call = data.get("toolCall") or {}
    args = tool_call.get("args") or {}
    target = args.get("Path") or args.get("path") or ""
    norm = target.replace("\\", "/").lower()

    if not norm.endswith("/static/ipad.html") and norm != "static/ipad.html":
        sys.stdout.write("{}")
        return 0

    if not os.path.exists(target):
        cwd = data.get("cwd") or ""
        candidate = os.path.join(cwd, target) if cwd else target
        if not os.path.exists(candidate):
            sys.stdout.write("{}")
            return 0
        target = candidate

    agents_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    validator_path = os.path.join(
        agents_dir, "skills", "ipad-es5-guard", "scripts", "check_ipad_es5.py"
    )
    if not os.path.exists(validator_path):
        sys.stdout.write("{}")
        return 0

    spec = importlib.util.spec_from_file_location("check_ipad_es5", validator_path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)

    issues = mod.check_file(target)
    if not issues:
        sys.stdout.write("{}")
        return 0

    lines = [
        f"HOOK ALERT (ipad-es5-post-check): {len(issues)} iOS 9.3.6 compatibility issue(s) detected in static/ipad.html. Fix immediately:"
    ]
    for ln, kind, label, snippet in issues[:15]:
        lines.append(f"  - Line {ln} [{kind}]: {label} ({snippet!r})")
    if len(issues) > 15:
        lines.append(f"  ... and {len(issues) - 15} more.")

    sys.stdout.write(json.dumps({"overwriteResult": "\n".join(lines)}, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
