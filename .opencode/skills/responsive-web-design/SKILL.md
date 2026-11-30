---
name: responsive-web-design
description: Use when creating or reviewing responsive website layouts, mobile navigation, responsive typography, grids, images, forms, breakpoints, or touch interactions.
---

# Responsive Web Design

Make layouts adapt to content and interaction—not just to a list of device widths.

## Method

- Inspect the current breakpoints and layout conventions before adding new ones.
- Use mobile-first CSS when appropriate, but preserve the project's established approach.
- Prefer fluid sizing (`min()`, `max()`, `clamp()`, flexible grid and flex layouts) over excessive breakpoint overrides.
- Define breakpoints when the layout stops working, not because a device model has a particular width.
- Use CSS Grid for two-dimensional page structures and Flexbox for one-dimensional alignment.
- Ensure images and media scale without distortion; use `object-fit` and intentional focal positioning.
- Let navigation collapse into an accessible mobile pattern with clear open/close state.
- Make tables, code blocks, charts, and long labels usable on small screens.

## Required checks

Review at minimum:
- Narrow mobile: 320–360 CSS px.
- Typical mobile: 375–430 CSS px.
- Tablet: around 768 CSS px.
- Laptop: around 1280 CSS px.
- Wide desktop: 1440 CSS px and above.

At each width check:
- No unintended horizontal scrolling.
- No clipped text, overlapping controls, or broken grid alignment.
- Readable typography and sensible line lengths.
- Buttons and form controls have comfortable touch targets.
- Sticky headers and fixed elements do not cover content.
- Images, hero sections, and card layouts retain a deliberate composition.

Use browser/device emulation or screenshots if available. Fix root layout causes instead of adding one-off hacks for individual widths.
