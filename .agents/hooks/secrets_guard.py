#!/usr/bin/env python3
"""PreToolUse hook: block accidental edits, commits, or uploads of secrets and live DB."""

import json
import os
import re
import sys


PROTECTED_BASENAMES = {
    "config.json",
    ".env",
    "lan.env",
    "fridge_data.db",
    "fridge_data.db-wal",
    "fridge_data.db-shm",
}


def emit(decision: str, reason: str = ""):
    payload = {"decision": decision}
    if reason:
        payload["reason"] = reason
    sys.stdout.write(json.dumps(payload, ensure_ascii=False))
    sys.stdout.flush()


def is_protected_path(path_str: str) -> bool:
    if not path_str:
        return False
    norm = path_str.replace("\\", "/").strip().lower()
    base = os.path.basename(norm)
    if base in PROTECTED_BASENAMES:
        return True
    if base.endswith(".db") and not norm.startswith("data_backups/"):
        return True
    return False


def check_command(cmd: str):
    c = (cmd or "").strip()
    if not c:
        return "allow", ""

    # Block force-adding ignored files to git
    if re.search(r"\bgit\s+add\b[^\n;|&]*(?:\s-f\b|\s--force\b)", c, flags=re.IGNORECASE):
        return "deny", "Blocked by secrets-guard: 'git add -f/--force' can stage ignored secret files."

    # Block staging or committing protected files explicitly
    if re.search(r"\bgit\s+(?:add|commit)\b", c, flags=re.IGNORECASE):
        if re.search(r"(?:^|[\s\"'/\\])(config\.json|\.env|lan\.env|[^\s\"'/\\]+\.db)(?:$|[\s\"'])", c, flags=re.IGNORECASE):
            return "deny", "Blocked by secrets-guard: never stage or commit config.json, .env, lan.env, or *.db."

    # Block uploading secrets/DB to remote server via scp (allow downloading backups where remote:path comes first)
    if re.search(r"\bscp\b", c, flags=re.IGNORECASE):
        if re.search(r"\bscp\b[^\n;|&]*\b(config\.json|\.env|lan\.env|fridge_data\.db)\b[^\n;|&]*:", c, flags=re.IGNORECASE):
            return "deny", "Blocked by secrets-guard: uploading config.json/.env/lan.env/fridge_data.db via scp is prohibited."

    # Require explicit confirmation for emergency ADB config.json recovery
    if re.search(r"\badb\b[^\n;|&]*\bpush\b[^\n;|&]*\bconfig\.json\b", c, flags=re.IGNORECASE):
        return "force_ask", "Confirm emergency ADB push of config.json to H96 Max."

    return "allow", ""


def main() -> int:
    try:
        raw = sys.stdin.read()
        data = json.loads(raw) if raw.strip() else {}
    except Exception:
        emit("allow")
        return 0

    tool_call = data.get("toolCall") or {}
    name = (tool_call.get("name") or "").lower()
    args = tool_call.get("args") or {}

    if name in ("write_file", "edit_file"):
        target = args.get("Path") or args.get("path") or ""
        if is_protected_path(target):
            emit(
                "deny",
                f"Blocked by secrets-guard: modifying protected file '{os.path.basename(target)}' is not allowed. "
                "Use config.example.json or lan.env.example for schema changes.",
            )
            return 0

    elif name == "run_command":
        cmd = args.get("CommandLine") or args.get("command") or ""
        decision, reason = check_command(cmd)
        emit(decision, reason)
        return 0

    emit("allow")
    return 0


if __name__ == "__main__":
    sys.exit(main())
