# Mitko X

Production agentic systems for enterprise, industry, and defense.

## GitHub → Cloudflare

Work directly with this repository. The website source is `index.html`, `css/styles.css`, `js/main.js`, the policy/error HTML pages, and `img/`.

Review the changes, then commit and push through your usual GitHub workflow. Your existing Cloudflare Git integration builds/deploys the configured branch. This redesign does not change the domain, hosting configuration, production branch, or Git remotes. No ZIP upload or new hosting service is required.

There is no frontend dependency installation or framework build. Keep the current Cloudflare build settings. `scripts/build.py` remains an optional helper for configurations that already publish a `dist/` directory; generated artifacts are not the source of truth.

## Local preview

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```

Open [localhost:8765](http://localhost:8765).

## Editing

- **Positioning and copy:** `index.html`. All three sector descriptions exist in the HTML for indexing and no-JavaScript access.
- **Palette and layout:** the CSS variables and responsive rules in `css/styles.css`.
- **Typography:** self-hosted Barlow Condensed and Instrument Sans in `css/`, with their SIL Open Font Licenses.
- **Homepage photography:** illustrative hero and sector WebP assets in `img/`.
- **Brand assets:** editable SVG sources in `img/`, with matching favicon/share PNGs.
- **Contact:** email and copy actions resolve the masked contact address after activation. No form backend or calendar service is configured.
- **Headers:** `_headers` supplies Cloudflare Pages response headers. Existing legacy Worker configuration is retained.

## Accessibility and performance

The sector selector supports arrow keys, Home, End, and ordinary tab navigation. Content and manual email instructions are available without JavaScript.

The homepage entrance, scroll-linked hero movement, and sector transitions respect reduced motion. The frontend makes no external font, library, or tracking requests.

See `REDESIGN.md` for the current design rationale and verification results.
