---
name: accessibility-audit
description: Use when building or auditing website accessibility, semantic HTML, keyboard navigation, focus states, forms, screen-reader support, color contrast, dialogs, or WCAG compliance.
---

# Accessibility Audit

Treat accessibility as a core product requirement. Target WCAG 2.2 AA where practical; do not claim formal compliance without a complete audit.

## Audit workflow

1. Inspect page structure, landmarks, headings, controls, forms, dialogs, media, and dynamic content.
2. Navigate using keyboard only: Tab, Shift+Tab, Enter, Space, Escape, and arrow keys where expected.
3. Verify visible focus and logical focus order.
4. Check color contrast for text, icons, borders, and focus indicators.
5. Inspect accessible names, labels, descriptions, error messages, and status announcements.
6. Check zoom/reflow, reduced motion, and narrow viewport behavior.
7. Use automated tools when available, but manually verify interaction and screen-reader semantics.

## Implementation requirements

- Use semantic elements (`header`, `nav`, `main`, `footer`, `button`, `a`, `form`, `label`) correctly.
- Every input needs a programmatic label; placeholders are not labels.
- Buttons must have an accessible name and correct type.
- Links navigate; buttons perform actions.
- Images need appropriate alt text. Decorative images should use empty alt text.
- Maintain logical heading order and one clear page-level heading in typical page structures.
- Do not communicate status by color alone.
- Provide visible focus styles; never remove outlines without a clear replacement.
- Ensure dialogs manage focus, close predictably, and return focus to the trigger.
- Respect `prefers-reduced-motion`.
- Use ARIA only when native HTML cannot express the required semantics. Do not add redundant roles.

## Report format

List each issue with severity, affected element/location, user impact, reproduction steps, and a specific fix. Separate verified issues from potential risks. Re-test after fixes.
