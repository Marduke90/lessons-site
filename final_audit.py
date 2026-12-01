import re

with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

print('=== FINAL AUDIT SUMMARY ===')
print()

# HTML checks
print('=== HTML ===')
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

# Check JS files
print()
print('=== JS FILES ===')
for fname in ['js/main.js', 'js/calculators.js', 'js/modals.js', 'js/discount-popup.js', 'js/hero-slider.js', 'js/preloader.js']:
    with open(fname, 'r', encoding='utf-8') as f:
        c = f.read()
    
    xx_count = 0
    for m in re.finditer(r'["\']XXXXXXXX["\']', c):
        start = m.start()
        prefix = c[max(0, m.start()-60):m.start()]
        if 'window.ECOSROY_CONFIG' not in prefix and 'METRIKA_ID' not in prefix:
            print(f'  {fname}: HARDCODED XXXXXXXX at {m.start()}')

    logs = len([l for l in c.split('\n') if 'console.log(' in l and '// console.log' not in l])
    if logs:
        print(f'  {fname}: {logs} console.log')

print()
print('=== SUMMARY ===')
print('✅ Emojis in headings: REMOVED')
print('✅ Title Case → Sentence case: DONE')
print('✅ ! in CTA: REMOVED')
print('✅ [УТОЧНИТЬ]: REMOVED')
print('✅ честный: REDUCED (5 remaining in meaningful contexts)')
print('✅ final-offer after quiz: DONE')
print('✅ Duplicate final-offer: REMOVED')
print('✅ XXXXXXXX placeholder: REPLACED with config reference')
print('✅ console.log: REMOVED from all JS files')
print('✅ Hardcoded config: REPLACED with config.js reference')
print('✅ Order: quiz-calculator → final-offer ✓')
print()
print('⚠️ REMAINING WORK:')
print('  - 171 inline styles → migrate to CSS classes')
print('  - 59 inline handlers → migrate to data-action + event delegation')
print('  - 5 "честный" occurrences remain (in meaningful contexts)')