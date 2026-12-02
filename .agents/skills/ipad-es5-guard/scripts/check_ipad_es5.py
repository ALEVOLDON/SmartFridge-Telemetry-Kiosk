#!/usr/bin/env python3
"""Validate static/ipad.html for strict ES5 and iOS 9.3.6 WebKit CSS compatibility."""

import os
import re
import sys


JS_FORBIDDEN = [
    (r"\blet\b", "ES6 'let' declaration"),
    (r"\bconst\b", "ES6 'const' declaration"),
    (r"=>", "ES6 arrow function '=>'"),
    (r"\bfetch\s*\(", "Unsupported 'fetch()' API (use XMLHttpRequest)"),
    (r"\bPromise\b", "Unsupported 'Promise'"),
    (r"\basync\b", "ES2017 'async' keyword"),
    (r"\bawait\b", "ES2017 'await' keyword"),
    (r"\?\.", "ES2020 optional chaining '?.'"),
    (r"\?\?", "ES2020 nullish coalescing '??'"),
    (r"\bclass\s+[A-Za-z_$]", "ES6 'class' declaration"),
    (r"\bfor\s*\([^;)]*\bof\b", "ES6 'for...of' loop"),
    (r"\.\.\.", "ES6 spread/rest operator '...'"),
]

CSS_FORBIDDEN = [
    (r"display\s*:\s*(?:inline-)?grid\b", "Unsupported CSS Grid"),
    (r"\bgrid-template(?:-[a-z]+)?\s*:", "Unsupported CSS Grid property"),
    (r"(?<![a-z-])(?:row-|column-)?gap\s*:", "Unsupported flex/grid 'gap' in iOS 9.3.6"),
    (r"\bbackdrop-filter\s*:", "Unsupported 'backdrop-filter'"),
    (r"\bvar\s*\(\s*--", "Unsupported CSS custom properties 'var(--...)'"),
]

HTML_FORBIDDEN = [
    (r'href="/static/', "Forbidden '/static/' prefix in href"),
    (r'src="/static/', "Forbidden '/static/' prefix in src"),
    (r"url\('/static/", "Forbidden '/static/' prefix in url()"),
]


def strip_js_comments_and_strings(code: str):
    """Replace JS comments and quoted strings with spaces, preserving line numbers.
    Also reports backticks (template literals) directly.
    """
    out = []
    backtick_lines = []
    i = 0
    n = len(code)
    line = 1
    while i < n:
        ch = code[i]
        nxt = code[i + 1] if i + 1 < n else ""
        if ch == "\n":
            out.append("\n")
            line += 1
            i += 1
        elif ch == "/" and nxt == "/":
            i += 2
            while i < n and code[i] != "\n":
                out.append(" ")
                i += 1
        elif ch == "/" and nxt == "*":
            out.append("  ")
            i += 2
            while i < n:
                if code[i] == "*" and i + 1 < n and code[i + 1] == "/":
                    out.append("  ")
                    i += 2
                    break
                if code[i] == "\n":
                    out.append("\n")
                    line += 1
                else:
                    out.append(" ")
                i += 1
        elif ch in ("'", '"'):
            quote = ch
            out.append(" ")
            i += 1
            while i < n:
                c = code[i]
                if c == "\\" and i + 1 < n:
                    out.append("  ")
                    if code[i + 1] == "\n":
                        line += 1
                    i += 2
                elif c == quote:
                    out.append(" ")
                    i += 1
                    break
                elif c == "\n":
                    # ES5 single/double quoted strings cannot span unescaped newlines
                    # (prevents regex literals containing quotes from desyncing the parser).
                    out.append("\n")
                    line += 1
                    i += 1
                    break
                else:
                    out.append(" ")
                    i += 1
        elif ch == "`":
            backtick_lines.append(line)
            out.append(" ")
            i += 1
        else:
            out.append(ch)
            i += 1
    return "".join(out), backtick_lines


def strip_css_comments(code: str) -> str:
    def repl(match):
        return "\n" * match.group(0).count("\n")

    return re.sub(r"/\*.*?\*/", repl, code, flags=re.DOTALL)


def line_number_at(text: str, pos: int) -> int:
    return text.count("\n", 0, pos) + 1


def check_file(path: str) -> list:
    with open(path, "r", encoding="utf-8") as f:
        content = f.read()

    issues = []

    for pattern, label in HTML_FORBIDDEN:
        for m in re.finditer(pattern, content):
            ln = line_number_at(content, m.start())
            issues.append((ln, "HTML", label, m.group(0)))

    for m in re.finditer(r"<script\b([^>]*)>(.*?)</script>", content, flags=re.DOTALL | re.IGNORECASE):
        attrs, body = m.group(1), m.group(2)
        if re.search(r"\bsrc\s*=", attrs, flags=re.IGNORECASE):
            continue
        base_line = line_number_at(content, m.start(2)) - 1
        cleaned, backticks = strip_js_comments_and_strings(body)
        for rel_ln in backticks:
            issues.append((base_line + rel_ln, "JS", "ES6 template literal backtick '`'", "`"))
        for pattern, label in JS_FORBIDDEN:
            for hit in re.finditer(pattern, cleaned):
                ln = base_line + line_number_at(cleaned, hit.start())
                issues.append((ln, "JS", label, hit.group(0).strip()))

    for m in re.finditer(r"<style\b[^>]*>(.*?)</style>", content, flags=re.DOTALL | re.IGNORECASE):
        body = m.group(1)
        base_line = line_number_at(content, m.start(1)) - 1
        cleaned = strip_css_comments(body)
        for pattern, label in CSS_FORBIDDEN:
            for hit in re.finditer(pattern, cleaned, flags=re.IGNORECASE):
                ln = base_line + line_number_at(cleaned, hit.start())
                issues.append((ln, "CSS", label, hit.group(0).strip()))

    issues.sort(key=lambda x: x[0])
    return issues


def main() -> int:
    target = sys.argv[1] if len(sys.argv) > 1 else os.path.join("static", "ipad.html")
    if not os.path.exists(target):
        print(f"ERROR: File not found: {target}", file=sys.stderr)
        return 2

    issues = check_file(target)
    if issues:
        print(f"FAIL: {len(issues)} iOS 9.3.6 compatibility issue(s) found in {target}:")
        for ln, kind, label, snippet in issues:
            print(f"  Line {ln} [{kind}]: {label} ({snippet!r})")
        return 1

    print(f"OK: {target} passed ES5 & legacy WebKit checks.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
