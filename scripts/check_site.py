import urllib.request, re, sys

url = 'http://localhost:3000'
try:
    r = urllib.request.urlopen(url, timeout=10).read().decode()
except Exception as e:
    print('ERROR: could not fetch', e)
    sys.exit(2)

lr = r.lower()
checks = []
if '<meta name="viewport"' in lr or "<meta name='viewport'" in lr:
    checks.append('viewport meta: OK')
if re.search(r'<html[^>]*lang=["\']?\w+', lr):
    checks.append('lang attribute present')
if 'tandra-profile.jpg' in r:
    checks.append('profile image found')
if re.search(r'<img[^>]+alt=', r):
    checks.append('img alt attributes present')

print('\n'.join(checks) if checks else 'No basic checks passed')
