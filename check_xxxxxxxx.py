import re

for fname in ['js/main.js', 'js/calculators.js', 'js/modals.js', 'js/discount-popup.js', 'js/hero-slider.js', 'js/preloader.js']:
    with open(fname, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Check for XXXXXXXX that are NOT in the fallback pattern
    # Pattern: "XXXXXXXX" or 'XXXXXXXX' or `XXXXXXXX` NOT preceded by window.ECOSROY_CONFIG?.METRIKA_ID || 
    matches = []
    for m in re.finditer(r'["\']XXXXXXXX["\']', content):
        start = m.start()
        # Check if preceded by the fallback pattern
        prefix = content[max(0, m.start()-60):m.start()]
        if 'window.ECOSROY_CONFIG' not in prefix and 'METRIKA_ID' not in prefix:
            matches.append(m)
    
    total = len(matches)
    if total > 0:
        print(f'{fname}: {total} hardcoded XXXXXXXX')
    else:
        print(f'{fname}: OK')