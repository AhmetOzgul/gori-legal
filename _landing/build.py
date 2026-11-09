"""Builds the landing page in every app language from _landing/template.html and _landing/strings/<code>.json.

    python3 _landing/build.py

English is the site root (index.html); the others go to <code>/index.html, next to that language's legal pages.
Every string file must have exactly the keys of en.json. Jekyll skips folders starting with "_", so this one
is never published.
"""
import json, pathlib, re, sys, html

root = pathlib.Path(__file__).resolve().parent.parent
here = root / '_landing'
template = (here / 'template.html').read_text()
langs = ['en', 'tr', 'de', 'es', 'pt-br']
en = json.loads((here / 'strings' / 'en.json').read_text())
keys = set(re.findall(r'\{\{(\w+)\}\}', template)) - {'base', 'legal', 'shot', 'path'}
missing_in_en = keys - set(en)
if missing_in_en: sys.exit(f'en.json lacks {sorted(missing_in_en)}')

for code in langs:
    strings = json.loads((here / 'strings' / f'{code}.json').read_text())
    if set(strings) != set(en):
        sys.exit(f'{code}.json: missing {sorted(set(en) - set(strings))}, extra {sorted(set(strings) - set(en))}')
    out = template
    for k, v in strings.items():
        # strings are plain text; the template's attributes and text both take them escaped
        out = out.replace('{{' + k + '}}', html.escape(v, quote=True))
    base = './' if code == 'en' else '../'
    out = out.replace('{{path}}', '' if code == 'en' else code + '/').replace('{{base}}', base).replace('{{legal}}', code).replace('{{shot}}', code)
    # mark the current language in the footer's language list
    cur = 'href="' + (base if code == 'en' else base + code + '/') + '" lang='
    out = out.replace(cur, cur.replace('" lang=', '" aria-current="page" lang='), 1)
    left = re.findall(r'\{\{\w+\}\}', out)
    if left: sys.exit(f'{code}: unfilled {left[:5]}')
    dest = root / ('index.html' if code == 'en' else f'{code}/index.html')
    dest.write_text(out)
    print('wrote', dest.relative_to(root))
