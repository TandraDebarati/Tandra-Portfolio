from pathlib import Path

for path in [Path('accessibility/pa11y.json'), Path('accessibility/axe-report.json')]:
    print('---', path.name, '---')
    if not path.exists():
        print('MISSING')
        continue
    data = path.read_bytes()
    print('bytes:', data[:80])
    for encoding in ['utf-8', 'utf-16le', 'utf-16be']:
        try:
            text = data.decode(encoding)
            print('decoded', encoding, repr(text[:400]))
            break
        except Exception as exc:
            print('decode failed', encoding, exc)
    print()