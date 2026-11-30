---
name: wordpress-development
description: Use when building, customizing, debugging, optimizing, or deploying WordPress websites, themes, child themes, plugins, blocks, templates, or content structures.
---

# WordPress Development

Work with WordPress conventions and the project's existing architecture. Prefer maintainable, update-safe changes.

## Inspect before editing

- Determine WordPress and PHP versions, active theme, parent/child theme relationship, plugins, hosting stack, and deployment workflow.
- Inspect `wp-config.php` without exposing secrets, plus relevant theme/plugin files and database dependencies.
- Identify whether the project uses classic themes, block themes, Full Site Editing, custom blocks, page builders, or a headless setup.
- Back up files and database before risky migrations or production changes.

## Development rules

- Put custom theme changes in a child theme or a dedicated custom plugin where appropriate; do not edit WordPress core or vendor plugin files.
- Follow WordPress coding standards and use hooks/filters rather than modifying core behavior.
- Escape output (`esc_html`, `esc_attr`, `esc_url`) and sanitize/validate input (`sanitize_*`, `validate_*`, nonces, capability checks).
- Use `$wpdb->prepare()` for dynamic SQL. Prefer WordPress APIs for posts, metadata, options, users, and media.
- Enqueue scripts and styles correctly; avoid hardcoded asset URLs.
- Keep secrets in environment/configuration outside version control.
- Avoid installing plugins for features that can be implemented safely with existing capabilities.
- Consider caching, image optimization, backups, updates, and security in production.

## Content and SEO

- Use semantic templates and heading hierarchy.
- Ensure editable content remains manageable for site owners.
- Configure permalinks, metadata, sitemap, canonical URLs, and redirects appropriately.
- Do not hardcode business content that should be editable in the CMS.

## Deployment checklist

- Verify PHP/WordPress compatibility.
- Test forms, mail delivery, navigation, media, permalinks, and responsive layouts.
- Check logs and browser console.
- Confirm HTTPS, backups, file permissions, update strategy, and rollback plan.
- Never run destructive database operations or overwrite production data without explicit authorization.
