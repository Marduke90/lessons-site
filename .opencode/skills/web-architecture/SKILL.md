---
name: web-architecture
description: Use when starting a website or web application, selecting a frontend architecture, organizing routes and components, planning data flow, choosing rendering strategies, or refactoring a web project.
---

# Web Architecture

Design the smallest maintainable architecture that satisfies the product requirements. Do not introduce frameworks, services, abstractions, or dependencies without a concrete reason.

## Discovery

- Inspect the repository, package manifest, framework, build scripts, routing, styling system, tests, and deployment setup before changing anything.
- Identify whether this is a static site, CMS theme, server-rendered app, SPA, or full-stack application.
- Preserve established conventions unless there is a clear technical reason to change them.
- Clarify the target audience, page types, content model, integrations, authentication needs, SEO requirements, and hosting constraints.

## Architecture decisions

- Prefer the existing stack. If the project is greenfield, choose a mainstream, well-supported option appropriate to the requirements.
- Separate page composition, reusable UI, domain logic, data access, and infrastructure concerns.
- Keep components focused and cohesive. Avoid giant page components and premature component libraries.
- Define clear ownership for shared state. Keep state local unless multiple areas genuinely need it.
- Treat URL state as the source of truth for shareable filters, pagination, and navigation state where appropriate.
- Use server rendering or static generation when it benefits content delivery and SEO; use client-side rendering only where interaction requires it.
- Establish explicit loading, empty, error, and success states for asynchronous flows.
- Keep environment-specific configuration outside source code. Never commit secrets.

## Implementation plan

Before broad changes, produce a concise plan:
1. Existing architecture and constraints.
2. Proposed route/page structure.
3. Component and data boundaries.
4. Dependencies or migrations required.
5. Risks and validation commands.

Implement incrementally. Avoid unrelated rewrites. Keep dependencies minimal and verify compatibility with the project's installed versions.

## Quality gates

- Type checking and linting pass where configured.
- Production build succeeds.
- Routes resolve correctly, including unknown routes.
- No secret values are exposed in client bundles.
- Metadata, canonical URLs, and rendering behavior are appropriate.
- Architecture is documented only where a future maintainer needs the context.
