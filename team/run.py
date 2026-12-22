#!/usr/bin/env python3
"""One-command local release-readiness run for the PopClip Phone Formatter team.

Graph: User -> Lead -> Docs/Verifier -> Checker -> Lead (score >= 4) -> User.
No external LLM APIs and no secrets; all checks are local commands.
"""
from __future__ import annotations

import datetime
import pathlib
import re
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
RUNS = ROOT / "team" / "runs"
JSC_PATHS = [
    pathlib.Path("/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc"),
    pathlib.Path("/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Resources/jsc"),
]


def run_command(label: str, cmd: list[str], timeout: int = 300, optional: bool = False) -> dict:
    print(f"$ {' '.join(cmd)}", flush=True)
    try:
        proc = subprocess.run(
            cmd, cwd=ROOT, text=True, capture_output=True, timeout=timeout,
            errors="replace",
        )
        output = (proc.stdout or "") + (proc.stderr or "")
        rc = proc.returncode
        skipped = False
        reason = ""
    except subprocess.TimeoutExpired as exc:
        output = f"TIMEOUT after {timeout}s\n{exc.stdout or ''}{exc.stderr or ''}"
        rc = 124
        skipped = False
        reason = "timeout"
    except FileNotFoundError as exc:
        output = f"COMMAND NOT FOUND: {exc}"
        rc = 127
        skipped = False
        reason = "missing command"
    record = {
        "label": label, "cmd": " ".join(cmd), "rc": rc, "output": output.strip(),
        "skipped": skipped, "optional": optional, "reason": reason,
    }
    print(f"  -> exit {rc}{' (optional)' if optional else ''}", flush=True)
    return record


def git_short() -> str:
    try:
        out = subprocess.check_output(["git", "rev-parse", "--short", "HEAD"], cwd=ROOT, text=True).strip()
        status = subprocess.check_output(["git", "status", "--short", "--branch"], cwd=ROOT, text=True).strip()
        return f"{out} | {status.replace(chr(10), '; ')}"
    except Exception as exc:
        return f"git unavailable: {exc}"


def docs_check(version: str) -> tuple[bool, list[str]]:
    problems: list[str] = []
    required = ["README.md", "README.ru.md", "RELEASE_NOTES.md", "AUDIT_REPORT.md", "team.md"]
    for name in required:
        if not (ROOT / name).exists():
            problems.append(f"missing {name}")
    for name in ["README.md", "README.ru.md"]:
        path = ROOT / name
        if path.exists():
            text = path.read_text(encoding="utf-8")
            if f"badge/version-{version}-" not in text:
                problems.append(f"{name}: version badge != {version}")
    rn = ROOT / "RELEASE_NOTES.md"
    if rn.exists() and f"### v{version}" not in rn.read_text(encoding="utf-8"):
        problems.append(f"RELEASE_NOTES.md: no section v{version}")
    return (not problems, problems)


def main() -> int:
    args = set(sys.argv[1:])
    release = "--release" in args
    RUNS.mkdir(parents=True, exist_ok=True)
    now = datetime.datetime.now()
    stamp = now.strftime("%Y-%m-%d-%H%M%S")
    version = (ROOT / "VERSION").read_text(encoding="utf-8").strip() if (ROOT / "VERSION").exists() else "?"
    commit = git_short()
    records: list[dict] = []

    records.append(run_command("tests", ["make", "test"]))
    records.append(run_command("typecheck", ["make", "typecheck"]))
    if any(p.exists() for p in JSC_PATHS):
        records.append(run_command("jsc", ["make", "jsc"]))
    else:
        records.append({
            "label": "jsc", "cmd": "make jsc", "rc": 0,
            "output": "SKIPPED: jsc not found on this OS", "skipped": True,
            "optional": True, "reason": "jsc unavailable",
        })
    if pathlib.Path("/Applications/PopClip.app").exists():
        records.append(run_command("harness", ["make", "harness"], timeout=120, optional=True))
    else:
        records.append({
            "label": "harness", "cmd": "make harness", "rc": 0, "output": "SKIPPED: /Applications/PopClip.app not found",
            "skipped": True, "optional": True, "reason": "PopClip.app not installed",
        })
    records.append(run_command("verify-zip", ["make", "verify-zip"]))
    records.append(run_command("version-sync", ["make", "check-version-sync"]))
    records.append(run_command("audit", ["make", "audit"]))
    link_script = ROOT / "team" / "scripts" / "check-readme-links.py"
    if link_script.exists():
        records.append(run_command("links", [sys.executable, str(link_script), "README.md", "README.ru.md"], timeout=300))
    else:
        records.append({
            "label": "links", "cmd": "team/scripts/check-readme-links.py", "rc": 127,
            "output": "missing link audit script", "skipped": False, "optional": False, "reason": "missing script",
        })

    by_label = {r["label"]: r for r in records}
    core_ok = all(by_label[k]["rc"] == 0 for k in ("tests", "typecheck", "jsc"))
    release_ok = all(by_label[k]["rc"] == 0 for k in ("verify-zip", "version-sync", "audit"))
    harness_ok = by_label["harness"]["rc"] == 0  # skipped with rc=0 is documented
    links_ok = by_label["links"]["rc"] == 0
    docs_ok, docs_problems = docs_check(version)

    release_extra_ok = True
    release_notes: list[str] = []
    if release:
        status_out = subprocess.check_output(["git", "status", "--porcelain"], cwd=ROOT, text=True).strip()
        clean_ok = not status_out
        release_notes.append("clean tree: " + ("PASS" if clean_ok else f"FAIL ({status_out.replace(chr(10), '; ')})"))
        lib = run_command("check-lib", ["make", "check-lib"], timeout=120, optional=True)
        records.append(lib)
        bundled = re.search(r"Встроена:\s*(\S+)", lib["output"])
        latest = re.search(r"Latest:\s*(\S+)", lib["output"])
        lib_ok = bool(bundled and latest and bundled.group(1) == latest.group(1))
        release_notes.append(
            "library latest: " + ("PASS" if lib_ok else f"FAIL (bundled={bundled.group(1) if bundled else '?'}, latest={latest.group(1) if latest else '?'})")
        )
        release_extra_ok = clean_ok and lib_ok
        release_ok = release_ok and release_extra_ok

    criteria = [
        ("core_checks", core_ok, "make test + typecheck + jsc"),
        ("release_checks", release_ok, "verify-zip + check-version-sync + audit" + (" + clean tree + library latest" if release else "")),
        ("harness", harness_ok, "make harness or documented skip"),
        ("links", links_ok, "local/assets/SVG + external URLs"),
        ("docs_sync", docs_ok, "README EN/RU + RELEASE_NOTES + VERSION + report"),
    ]
    score = sum(1 for _, ok, _ in criteria if ok)
    passed = score >= 4 and (not release or score == 5)
    verdict = "PASS" if passed else "SENT_BACK"

    mode_label = "release" if release else "standard"
    lines = [
        f"# Team run {stamp} ({mode_label})",
        "",
        "## Handoff",
        f"- Done: Lead routed release-ready check to Docs Sync + Release Verifier.",
        f"- Attached: `team.md`, repo `{commit}`, version `{version}`.",
        "- Open: " + ("none" if passed else "; ".join(f"{n}: {why}" for n, ok, why in criteria if not ok)),
        f"- Check first: `team/runs/{stamp}.md`, `AUDIT_REPORT.md`, `VERSION`.",
        "",
        "## Verifier log",
        "| Check | Command | Exit |",
        "|---|---|---|",
    ]
    for r in records:
        reason = f" ({r['reason']})" if r["reason"] else ""
        lines.append(f"| {r['label']} | `{r['cmd']}` | {r['rc']}{reason} |")
    lines.append("")
    for r in records:
        lines.append(f"### {r['label']} — exit {r['rc']}")
        lines.append("```text")
        lines.append(r["output"] or "(no output)")
        lines.append("```")
        lines.append("")
    lines.extend([
        "## Docs check",
        f"- version: `{version}`",
        f"- problems: {', '.join(docs_problems) if docs_problems else 'none'}",
        *(["- release mode:", *[f"  - {n}" for n in release_notes]] if release else []),
        "",
        "## Checker score",
        f"**{score}/5 ({verdict})**",
        "",
    ])
    for name, ok, why in criteria:
        lines.append(f"- {'PASS' if ok else 'FAIL'} — {name}: {why}")
    lines.extend([
        "",
        "## Lead report (5 lines)",
        f"- Done: tests/typecheck/JSC + release gates + links + docs sync checked at `{commit}`.",
        f"- Checker score: {score}/5 ({verdict}).",
        f"- Sent back: {'none' if passed else 'see FAIL checks above'}.",
        "- Needs me: " + (("approve tag/release (no publish performed)" if release else "nothing; no publish/tag/release performed") if passed else "review failing checks"),
        "- Next step: " + (("run `make release` only after approval" if release else "keep release-ready; rerun after changes") if passed else "Checker returns exact fixes (max 2 rounds)"),
        "",
        "## Approval point",
        "- No push, tag, release, install, or schedule was performed.",
        "",
    ])

    log_path = RUNS / f"{stamp}.md"
    log_path.write_text("\n".join(lines), encoding="utf-8")
    print(f"Log: {log_path}")
    print("Lead report:")
    print(f"- Done: tests/typecheck/JSC + release gates + links + docs sync checked at `{commit}` ({mode_label}).")
    print(f"- Checker score: {score}/5 ({verdict}).")
    print(f"- Sent back: {'none' if passed else 'see FAIL checks above'}.")
    print("- Needs me: " + (("approve tag/release (no publish performed)" if release else "nothing; no publish/tag/release performed") if passed else "review failing checks"))
    print("- Next step: " + (("run `make release` only after approval" if release else "keep release-ready; rerun after changes") if passed else "Checker returns exact fixes (max 2 rounds)"))
    return 0 if passed else 1


if __name__ == "__main__":
    sys.exit(main())
