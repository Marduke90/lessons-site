import re

with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

print('=== HTML CHECKS ===')
print('Inline styles:', len(re.findall(r'style="', content)))
print('Inline handlers:', len(re.findall(r'on(click|input|change)=', content)))
print('emoji in h2/h3:', sum(1 for h in re.findall(r'<h[23][^>]*>([^<]+)</h[23]>', content) if any(c in h for c in '🎁🛡️⏰🧮🏗️📋🏛️🏦📊🗺️🚀✨🎯')))
print('Title case:', sum(1 for h in re.findall(r'<h[23][^>]*>([^<]+)</h[23]>', content) if re.search(r'[А-Я][а-я]+ [А-Я][а-я]', h)))
print('[УТОЧНИТЬ]:', content.count('[УТОЧНИТЬ]'))
print('честный:', len(re.findall(r'честн(ый|ая|ое|ые|о|а|ы)', content, re.IGNORECASE)))
print('! in CTA:', len(re.findall(r'btn--primary[^>]*>[^<]*!', content)))
print('final-offer sections:', len(re.findall(r'<section class="final-offer"', content)))
print('quiz-calculator:', 'quiz-calculator' in content)
print('final-offer position:', content.find('class="final-offer"'))
print('quiz-calculator position:', content.find('class="quiz-calculator"'))
print('Order correct:', content.find('class="quiz-calculator"') < content.find('class="final-offer"'))

for fname in ['js/main.js', 'js/calculators.js', 'js/modals.js', 'js/discount-popup.js', 'js/hero-slider.js', 'js/preloader.js']:
    with open(fname, 'r', encoding='utf-8') as f:
        c = f.read()
    
    xx_count = 0
    for m in re.finditer(r'["\']XXXXXXXX["\']', c):
        start = m.start()
        prefix = c[max(0, m.start()-60):m.start()]
        if 'window.ECOSROY_CONFIG' not in prefix and 'METRIKA_ID' not in prefix:
            print(f'{fname}: HARDCODED XXXXXXXX at {m.start()}')

print('All JS files checked for XXXXXXXX')

print('All JS files checked for console.log:')
for fname in ['js/main.js', 'js/calculators.js', 'js/modals.js', 'js/discount-popup.js', 'js/hero-slider.js', 'js/preloader.js']:
    with open(fname, 'r', encoding='utf-8') as f:
        c = f.read()
    logs = len([l for l in c.split('\n') if 'console.log(' in l and '// console.log' not in l])
    if logs:
        print(f'  {fname}: {logs} console.log')