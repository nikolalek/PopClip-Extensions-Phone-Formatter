#!/usr/bin/env python3
"""Check local links/assets and external URLs in README files.

Usage:
    check-readme-links.py [--no-external] [--timeout 20] [--retries 3] [FILES...]
"""
from __future__ import annotations

import argparse
import re
import subprocess
import sys
import time
import urllib.parse
import xml.etree.ElementTree as ET
from pathlib import Path

URL_RE = re.compile(r'https?://[^\s)"\']+')
LOCAL_MD_RE = re.compile(r'\]\(([^)\s]+)(?:\s+"[^"]*")?\)')
LOCAL_HTML_RE = re.compile(r'(?:href|src)\s*=\s*"([^"]+)"')
SCHEME_RE = re.compile(r'^[a-zA-Z][a-zA-Z0-9+.-]*:')


def extract_urls(text: str) -> set[str]:
    urls: set[str] = set()
    for m in URL_RE.finditer(text):
        urls.add(m.group(0).rstrip('.,;'))
    for m in LOCAL_MD_RE.finditer(text):
        u = m.group(1).strip()
        if u and not URL_RE.fullmatch(u):
            urls.add(u)
    for m in LOCAL_HTML_RE.finditer(text):
        u = m.group(1).strip()
        if u:
            urls.add(u)
    return urls


def curl_status(url: str, timeout: int, retries: int) -> tuple[str, int]:
    last = '000'
    for attempt in range(1, retries + 1):
        try:
            proc = subprocess.run(
                [
                    'curl', '-L', '-s', '-o', '/dev/null',
                    '-m', str(timeout),
                    '-A', 'Mozilla/5.0 (README link audit)',
                    '-w', '%{http_code}', url,
                ],
                capture_output=True, text=True, timeout=timeout + 5,
            )
            code = proc.stdout.strip() or '000'
            last = code
            if code.startswith(('2', '3')):
                return code, attempt
            if code.startswith(('4',)) and code not in ('408', '429'):
                return code, attempt
        except (subprocess.TimeoutExpired, OSError):
            last = '000'
        if attempt < retries:
            time.sleep(1.5)
    return last, retries


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument('files', nargs='*', default=['README.md', 'README.ru.md'])
    parser.add_argument('--no-external', action='store_true')
    parser.add_argument('--timeout', type=int, default=20)
    parser.add_argument('--retries', type=int, default=3)
    args = parser.parse_args()

    local_total = local_bad = ext_total = ext_bad = 0
    xml_checked: set[Path] = set()
    errors: list[str] = []
    warnings: list[str] = []

    for name in args.files:
        path = Path(name)
        if not path.exists():
            errors.append(f'missing file: {name}')
            continue
        urls = extract_urls(path.read_text(encoding='utf-8'))
        for raw in sorted(urls):
            if raw.startswith('#') or raw.startswith('mailto:'):
                continue
            if raw.startswith(('http://', 'https://')):
                ext_total += 1
                if args.no_external:
                    continue
                code, attempts = curl_status(raw, args.timeout, args.retries)
                if not code.startswith(('2', '3')):
                    ext_bad += 1
                    errors.append(f'{name}: HTTP {code} (attempts={attempts}) {raw}')
                elif attempts > 1:
                    warnings.append(f'{name}: transient HTTP {code} after {attempts} attempts {raw}')
                continue
            if SCHEME_RE.match(raw):
                continue
            local = urllib.parse.unquote(raw.split('#')[0])
            if not local:
                continue
            local_total += 1
            target = (path.parent / local).resolve()
            if not target.exists():
                local_bad += 1
                errors.append(f'{name}: missing local target {raw}')
                continue
            if target.suffix.lower() == '.svg' and target not in xml_checked:
                xml_checked.add(target)
                try:
                    ET.parse(target)
                except ET.ParseError as exc:
                    local_bad += 1
                    errors.append(f'{name}: invalid SVG XML {raw}: {exc}')

    print(f'Local links/assets: {local_total - local_bad}/{local_total} OK')
    print(f'SVG XML checked: {len(xml_checked)}')
    print(f'External URLs: {ext_total} total, checked={0 if args.no_external else ext_total}, failed={ext_bad}')
    for w in warnings:
        print(f'RETRIED {w}')
    for e in errors:
        print(f'FAIL {e}')
    if args.no_external:
        print('NOTE: external URLs were not checked (--no-external)')
    return 1 if errors else 0


if __name__ == '__main__':
    sys.exit(main())
