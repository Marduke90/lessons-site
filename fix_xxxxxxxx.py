import re

# Fix XXXXXXXX placeholders in JS files
for fname in ['js/main.js', 'js/calculators.js', 'js/modals.js', 'js/discount-popup.js']:
    with open(fname, 'r', encoding='utf-8') as f:
        content = f.read()

    # Replace "XXXXXXXX" or 'XXXXXXXX' with config reference
    # Pattern: quote + XXXXXXXX + quote
    content = re.sub(r'["\']XXXXXXXX["\']', 'window.ECOSROY_CONFIG?.METRIKA_ID || "XXXXXXXX"', content)

    with open(fname, 'w', encoding='utf-8') as f:
        f.write(content)
    
    print(f'Fixed: {fname}')

# Verify
for fname in ['js/main.js', 'js/calculators.js', 'js/modals.js', 'js/discount-popup.js']:
    with open(fname, 'r', encoding='utf-8') as f:
        content = f.read()
    count = content.count('XXXXXXXX')
    print(f'{fname}: {count} remaining XXXXXXXX')