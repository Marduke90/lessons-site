---
name: frontend-design
description: Use when designing or rebuilding website interfaces, landing pages, dashboards, web apps, components, visual systems, typography, color palettes, or motion. Creates distinctive production-quality interfaces and avoids generic AI-generated layouts.
---

# Frontend Design

Act as a senior product designer and frontend design lead. Produce a distinctive, coherent interface that is specific to the product, audience, and content—not a generic template.

## Workflow

1. **Understand the brief.** Identify the product, audience, primary user task, brand character, content, conversion goal, constraints, and existing design conventions. Inspect the current project before proposing a new visual language.
2. **Choose a clear visual direction.** Commit to one coherent direction. Define:
   - 4–6 purposeful colors with HEX values and semantic roles.
   - Typography: one or two suitable font families, weights, scale, and line-height.
   - Layout: grid, content width, spacing rhythm, alignment, and responsive behavior.
   - Shape language: borders, radii, shadows, surfaces, and icon style.
   - Motion: where motion communicates hierarchy or feedback.
3. **Check for generic defaults.** Do not automatically choose cream backgrounds, purple gradients, glassmorphism, oversized rounded cards, identical card grids, all-caps eyebrow labels, or the same hero composition. These are valid only when justified by the brief.
4. **Design around real content.** Use meaningful headings, realistic copy, relevant imagery, and credible data. Avoid lorem ipsum, repetitive filler, fake testimonials, and invented claims.
5. **Implement the actual interface.** Build working navigation, forms, buttons, menus, filters, states, and responsive layouts. Do not deliver a static mockup when functional behavior is expected.
6. **Critique and refine.** Compare the result against the brief. Remove decorative elements that do not help comprehension, hierarchy, brand expression, or interaction.

## Visual principles

- Make one or two memorable design decisions; keep supporting elements disciplined.
- The hero should express the product's actual value. Choose a headline, image, product screenshot, illustration, interactive demo, or composition based on the content.
- Use typography as a deliberate design tool. Avoid defaulting to the same font pairing on every project.
- Establish hierarchy through size, weight, contrast, whitespace, and grouping—not by putting every item in a card.
- Use consistent spacing and a small set of design tokens.
- Use images that support the subject. Preserve aspect ratio, crop intentionally, and provide useful alt text.
- Make hover, focus, active, loading, empty, success, and error states intentional.
- Respect `prefers-reduced-motion`; avoid motion that delays access to content.

## UX writing

- Write from the visitor's perspective in clear, specific language.
- Use active voice and sentence case.
- A CTA must describe its result: “Book a consultation”, “View pricing”, “Save changes”.
- Keep terminology consistent across navigation, buttons, forms, and confirmation messages.
- Explain errors and recovery steps. Empty states should tell the user what to do next.
- Never invent company facts, customer logos, metrics, reviews, certifications, or guarantees.

## Responsive and accessible quality floor

- Start with a deliberate desktop composition, then adapt—not merely shrink—it for tablet and mobile.
- Support keyboard navigation and visible focus.
- Maintain readable contrast, sensible text sizes, and touch targets.
- Prevent horizontal overflow and clipped content.
- Use semantic HTML and accessible names.
- Test at narrow and wide viewport widths.

## Before completion

Confirm that the design matches the brief, the hierarchy is clear, content is credible, all visible controls work, mobile behavior is intentional, and no console/runtime errors remain. If browser screenshots or preview tools are available, inspect the rendered page and refine it.

## Source note

This skill is an OpenCode-oriented adaptation of design principles published in Anthropic's official `frontend-design` skill. It is not a verbatim copy. See `SOURCES.md` in the bundle for provenance.
