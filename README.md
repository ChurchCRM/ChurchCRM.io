# ChurchCRM.io

Official marketing website for [ChurchCRM](https://churchcrm.io/?utm_source=github&utm_medium=referral&utm_campaign=github_content&utm_content=website_readme_home) — free, open-source church management software.

## Content strategy

Use the [editorial claim-review checklist](EDITORIAL-CHECKLIST.md) before publishing or updating site copy.

This repository implements the approved ChurchCRM marketing strategy. Keep public copy outcome-first: show how ChurchCRM helps churches organize people, groups, events, attendance, giving, volunteers, and related workflows before introducing implementation details. Product claims must be verified against the current CRM application, documentation, and releases.

## Repository responsibility

This repository is the source of truth for the public website:

- published pages and blog posts
- website-ready images and media
- Hugo layouts, content structure, CSS, and components
- public URLs, redirects, canonicals, hreflang, sitemap, and structured data
- website tests, builds, and deployment

The private `ChurchCRM/marketing` repository owns marketing strategy, research, campaign planning, unpublished drafts, social and email content, and reusable marketing templates. It may define the intent for website work, but Hugo-specific implementation guidance belongs here.

Product claims must be verified against `ChurchCRM/CRM`; technical instructions belong in `ChurchCRM/docs.churchcrm.io`.

## Tech Stack

- **[Hugo](https://gohugo.io/)** static site generator (`uglyURLs = true` to preserve `.html` URLs for SEO)
- **Bootstrap 5.3.3** — CSS components and utilities, plus JavaScript for interactive components
- **Inline SVGs** — social icons
- **GitHub Actions** — automated build and deploy to GitHub Pages

## Local Development

```bash
# Install Hugo (macOS)
brew install hugo

# Start dev server
hugo server

# Open http://localhost:1313
```

## Build

```bash
hugo --minify
# Output in public/
```

## Project Structure

```
ChurchCRM.io/
├── hugo.toml               # Hugo config (8 languages, uglyURLs)
├── content/en/             # English page frontmatter
├── layouts/
│   ├── index.html          # Home page
│   ├── demo/single.html    # Demo page
│   ├── install/single.html # Install page
│   ├── connect/single.html # Connect / community page
│   └── partials/           # Shared: navbar, footer, head, FABs
├── i18n/                   # Translations (en, es, pt, zh, fr, ru, de, ar)
├── static/
│   ├── css/                # Site and editorial design styles
│   ├── images/             # Screenshots
│   └── media/              # Logos, favicons
└── .github/workflows/
    └── deploy.yml          # Hugo build → GitHub Pages on push to master
```

## Pages & URLs

| Page | URL | Layout |
|------|-----|--------|
| Home | `/` | `layouts/index.html` |
| Demo | `/demo.html` | `layouts/demo/single.html` |
| Install | `/install.html` | `layouts/install/single.html` |
| Connect | `/connect.html` | `layouts/connect/single.html` |

## Multilingual

8 languages are configured: `en`, `es`, `pt`, `zh`, `fr`, `ru`, `de`, `ar`.

- English content lives at the root (`/`, `/demo.html`, etc.)
- Other languages are prefixed (`/de/`, `/de/demo.html`, etc.)
- UI strings are in `i18n/*.toml`; page content is in `content/{lang}/`

## Blog

- Blog posts live under `content/{lang}/blog/` (example: `content/en/blog/`).
- New posts should use the `archetypes/blog.md` frontmatter scaffold. Use `draft: true` while drafting.
- A draft may originate in the private marketing repository, but publication happens through a PR here.
- After that PR merges, the file under `content/{lang}/blog/` is canonical. Correct published content here; do not maintain a second editable copy in the marketing repository.
- Frontmatter fields we use: `title`, `date`, `lastmod`, `draft`, `author`, `description`, `summary`, `keywords`, `tags` (max 3), `featured_image`, and `featured_image_alt`. Don't set `url` or `slug`; the filename sets the permalink (`/blog/YYYY-MM-DD-slug.html`).
- To create a new post quickly: `hugo new content/en/blog/YYYY-MM-DD-slug.md` and edit the generated file.
- **Social preview images:** every page emits Open Graph and X/Twitter sharing metadata from `layouts/partials/social-image.html` using this priority:
  1. `social_image` frontmatter — a dedicated 1200×630 raster used only for link previews (differs from the visible page image when appropriate)
  2. `featured_image` frontmatter — used when no `social_image` is set
  3. Site default — `static/images/social/churchcrm-default-social-1200x630.png` for all other pages

  The partial emits absolute HTTPS `og:image`, `og:image:alt`, `twitter:image`, and `twitter:image:alt` for every page. `og:image:width` (1200) and `og:image:height` (630) are emitted only for the site default card, whose exact dimensions are known; custom `social_image`/`featured_image` values omit width/height so no incorrect metadata is claimed. Content authors can set `social_image` (and `social_image_alt`, which falls back to `featured_image_alt` then the page title) when a page needs a distinct sharing card. The blog archetype scaffolds all four fields. Do not point either field at an SVG — raster PNG/JPEG/WebP renders reliably across link-preview consumers.
- Never future-date a post. Hugo skips it, and nothing rebuilds the site when that date arrives. `node scripts/check-blog-listing.mjs` (run in CI after `hugo --minify`) fails if a published post is missing from `/blog/`.
- After merge, check that the deploy run passed and the post appears on `https://churchcrm.io/blog/`. Pages caches HTML for up to 10 minutes, so hard-refresh first.

## Localization

- Site UI strings are in `i18n/*.toml`; translate keys there for each language (use the `i18n/{lang}.toml` files).
- Content pages live in `content/{lang}/` — copy `content/en/` into a new language folder and translate.
- `hugo.toml` already includes the configured languages and `uglyURLs = true` to preserve `.html` URLs for SEO.
- A language without a full translation has one landing page, `content/en/languages/<code>.md`, listed in `data/app_languages.json`. Add both when the app gains a language.
- To add a full site language: update `hugo.toml` languages section, add an `i18n/{lang}.toml`, and create `content/{lang}/`.

## Build & Deployment

- Local development: install Hugo then run `hugo server -D` to preview drafts at `http://localhost:1313`.
- Production build: `hugo --minify` produces the static site in `public/`.
- CI/CD: a GitHub Actions workflow (`.github/workflows/deploy.yml`) builds the site and deploys to GitHub Pages whenever code is pushed to `master`.
- Static assets: the site loads Bootstrap CSS followed by `static/css/styles.css` and `static/css/redesign-2026.css`. Local images live in `static/images/`.
- If you want a similar site: fork this repo, update `hugo.toml` for your site params, add content under `content/`, and push to a branch configured to deploy.

## Screenshots

Screenshots come from the CDN. The `/screenshots/` page and the main pages read the captures and `manifest.json` from `params.cdnBase` (`https://cdn.churchcrm.io`) at build time, so new captures appear on the next build. Nothing is copied into this repo. Blog artwork is the website's own and lives in `static/images/blogs/`.

## Browser smoke tests

After `hugo --minify`, run `npm run test:e2e:install-browsers` and
`npm run test:e2e`. All checks run on desktop Chromium; tests tagged
`@responsive` also run on mobile Chromium. CI retains one retry and records a
trace on the first retry, but fails if a test only passes on retry.

The full suite checks real CDN resources. If the CDN is unreachable and you
already have a built `public/` directory, run the markup, layout, and interaction
checks independently with `npm run test:e2e -- --grep-invert @cdn-live`.
Run the live image and resource-error checks with
`npm run test:e2e -- --grep @cdn-live` once connectivity returns. CI runs both
sets by default. A fresh Hugo build still requires the CDN manifest.

## Deployment

Push to `master` triggers the GitHub Actions workflow which:
1. Builds the site with Hugo
2. Deploys to GitHub Pages

The live site is at [churchcrm.io](https://churchcrm.io/?utm_source=github&utm_medium=referral&utm_campaign=github_content&utm_content=website_readme_live_site).
## Testimonials
Follow the [testimonial permission and publishing guide](docs/testimonials.md) before adding or reusing a quote.
