---
name: webapp-testing
description: Use when testing a website or web application, reproducing UI bugs, validating forms and navigation, running browser checks, or performing end-to-end regression testing.
---

# Web Application Testing

Verify user-visible behavior with repeatable tests. Use the project's existing test stack before introducing new tooling.

## Plan tests from user journeys

Cover the most important flows:
- First visit and primary navigation.
- Main conversion/action (signup, contact, purchase, booking, or submission).
- Form validation and error recovery.
- Authentication and permission boundaries, if present.
- Empty, loading, success, and failure states.
- Responsive navigation and key mobile interactions.
- Unknown routes and direct page reloads.

## Test strategy

- Start with existing unit/component/e2e scripts and test conventions.
- Use browser automation (such as Playwright) only if already installed or explicitly approved for installation.
- Prefer stable selectors: accessible roles and names, labels, and test IDs where necessary.
- Avoid brittle selectors based on CSS structure or visual position.
- Keep tests independent and reset data/state between runs.
- Mock external services when testing deterministic UI behavior; separately verify integration boundaries where possible.

## Browser checks

- Check console errors and failed network requests.
- Verify navigation destinations and browser back/forward behavior.
- Submit valid and invalid forms.
- Test keyboard interaction and focus behavior.
- Check representative viewport widths.
- Confirm links and buttons have real outcomes.

## Bug reports

For each failure include:
- Steps to reproduce.
- Expected vs actual behavior.
- Affected route/component and viewport.
- Console/network evidence when available.
- Severity and a suggested fix.

Do not claim full coverage from a small smoke test. Report exactly what was and was not tested.
