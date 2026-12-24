#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
for command in node python3 unzip; do
  command -v "$command" >/dev/null || { echo "Missing $command" >&2; exit 1; }
done
for src in docs/*.js docs/airway-run/*.js; do node --check "$src"; done
python3 -B - <<'PY'
from html.parser import HTMLParser
from pathlib import Path
from zipfile import ZipFile
from urllib.parse import urljoin, urlsplit
import re

root = Path('docs').resolve()
base = 'https://lab.github.io/PULSE/'
def asset(name, relative=''):
    if not name or name.startswith(('#', 'data:', 'https://')):
        return
    url = urljoin(urljoin(base, relative),name)
    if not url.startswith(base):
        raise ValueError('Expected a project-relative link: '+name)
    local = root / urlsplit(url[len(base):]).path
    if not local.is_file() or root not in local.resolve().parents:
        raise FileNotFoundError(local)
class Assets(HTMLParser):
    def handle_starttag(self, tag, attrs):
        for key, value in attrs:
            if key in ('src','href'):
                asset(value)
Assets().feed((root/'index.html').read_text())
for file in root.rglob('*.css'):
    for value in re.findall(r'url\(([^)]+)\)',file.read_text()):
        asset(value.strip(" '\""),file.relative_to(root).as_posix())
for file in root.rglob('*.js'):
    if '/api/contributions' in file.read_text():
        raise ValueError('Unexpected server dependency')
for archive,folder in [('PULSE-airway',Path('qa/airway')),('PULSE-airway-run',root/'airway-run')]:
    with ZipFile(root/(archive+'.zip')) as z:
        if z.testzip() is not None:
            raise ValueError(archive+' failed ZIP verification')
        for filename in z.namelist():
            item=Path(filename)
            if len(item.parts)!=2 or item.parts[0]!=archive or z.read(filename)!=(folder/item.name).read_bytes():
                raise ValueError('Download disagrees with source: '+filename)
print('Verified assets under /PULSE/ and both public downloads.')
PY
node qa/fieldwork.cjs
node qa/airway-run.cjs
python3 -B qa/airway/check.py
python3 -B docs/airway-run/reference.py
echo "All PULSE website checks passed."
