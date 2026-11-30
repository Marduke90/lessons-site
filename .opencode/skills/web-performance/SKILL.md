---
name: web-performance
description: Use when improving website loading speed, Core Web Vitals, bundle size, image delivery, caching, rendering performance, or diagnosing slow pages.
---

# Web Performance

Improve real user experience using evidence. Measure before optimizing and avoid speculative rewrites.

## Diagnose

- Inspect framework/build configuration and current asset delivery.
- Measure page load and, where possible, Core Web Vitals: LCP, INP, and CLS.
- Identify the actual bottleneck: server response, render-blocking resources, JavaScript, images, fonts, third-party scripts, layout shifts, or network requests.
- Compare production build behavior, not only development mode.

## Prioritize

1. **Images:** use appropriate dimensions, modern formats where supported, responsive sources, compression, and lazy loading below the fold. Do not lazy-load the main LCP image.
2. **Fonts:** subset where practical, preload only critical fonts, use `font-display`, and avoid excessive weights.
3. **JavaScript:** remove unused dependencies, split code by route/feature, defer non-critical scripts, and avoid unnecessary hydration.
4. **CSS:** remove unused rules where safe, keep critical rendering paths lean, and avoid expensive layout thrashing.
5. **Network:** use caching and compression correctly; reduce unnecessary requests and third-party scripts.
6. **Rendering:** reserve media dimensions, avoid layout shifts, and render content as early as the architecture allows.

## Safety

- Do not remove functionality or accessibility to improve a score.
- Do not add a caching layer without understanding invalidation and user-specific data.
- Do not cache authenticated or personalized responses publicly.
- Avoid arbitrary performance budgets; propose budgets based on the product and current baseline.

## Verify

Record baseline, change, and result. Run production build and re-measure. Report metrics and test conditions honestly; distinguish lab data from field data.
