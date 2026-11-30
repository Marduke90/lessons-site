---
name: frontend-implementation
description: Use when implementing or modifying production frontend code, pages, components, forms, navigation, interactive states, or styling in an existing web project.
---

# Frontend Implementation

Implement the requested interface as working production code while preserving the project's stack and conventions.

## First inspect

Read the relevant source files and package scripts. Identify framework and version, routing, component patterns, CSS approach, design tokens, icon library, test setup, and existing reusable components. Do not replace working infrastructure just to match a preferred stack.

## Build process

1. Translate the request into visible elements, user actions, data requirements, and responsive states.
2. Reuse existing components and tokens. Extend the design system consistently.
3. Build semantic structure before adding visual polish.
4. Implement real interactions: navigation, form validation, submission feedback, menus, tabs, accordions, filters, and dialogs.
5. Keep components cohesive and avoid duplicated styling or unnecessary abstractions.
6. Use the project's established package manager and scripts. Do not casually rewrite lockfiles or upgrade dependencies.
7. Run the relevant tests, lint, typecheck, and production build.

## Engineering rules

- Prefer semantic HTML elements over clickable `div` elements.
- Use stable keys and predictable state updates.
- Avoid direct DOM manipulation when the framework provides a declarative solution.
- Avoid `!important` and broad global selectors unless the project already uses them intentionally.
- Do not use arbitrary Unicode symbols as substitutes for a proper icon system.
- Avoid inline styles for repeated design values; use tokens or the project's styling conventions.
- Add dependencies only when they materially improve the result.
- Do not leave placeholder links, dead buttons, fake form submissions, or TODOs presented as completed work.
- Handle errors and loading states; do not silently swallow failures.

## Completion report

Summarize files changed, behavior implemented, commands run, test/build outcomes, and any remaining limitations. Never claim a test passed unless it was actually run.
