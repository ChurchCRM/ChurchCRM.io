# Security review: churchcrm.io website (December 2026)

Scope: this repository (Hugo templates, content, static JS, CI/CD workflows,
test tooling) and the GitHub settings that could be read from here. The site is
static, has no forms, logins or server code, so the real risks are
**supply chain** (what code ends up running on visitors' browsers) and
**pipeline integrity** (who and what can change production).

Reviewed at commit `1a17ebd`.

## Status

| # | Item | Status |
|---|------|--------|
| 1 | Branch protection | **Partly fixed.** `.github/CODEOWNERS` added. The ruleset on `master` and the `github-pages` environment restriction are repository settings an admin must turn on. |
| 2 | sf-syn.com badge scripts | Fixed: scripts removed; plain review-site links kept. |
| 3 | Bootstrap SRI | Fixed: hashes added (checked against the `bootstrap@5.3.3` npm package). `scripts/check-third-party-assets.mjs` now fails CI on any unpinned external script or stylesheet. |
| 4 | Workflow token scope | Fixed in the workflows: `permissions: contents: read` on deploy, `persist-credentials: false` on both. Setting the repo default to read-only is still an admin task. |
| 5 | npm lockfile | Fixed: `package-lock.json` committed, workflows use `npm ci`. |
| 6 | Hugo checksum | Fixed: `HUGO_DEB_SHA256` verified with `sha256sum -c` before install. |

## Must fix

### 1. `master` has no branch protection or rulesets

**Evidence:** `GET repos/ChurchCRM/ChurchCRM.io/branches/master` returns
`"protected": false`; `GET .../rulesets` returns `[]`. There is no
`.github/CODEOWNERS`.

**Risk:** every push to `master` is deployed straight to churchcrm.io by
`.github/workflows/deploy.yml`. Any account or bot with write access (several
automation accounts commit here) can push unreviewed HTML/JS to production,
force-push over history, or delete the branch. One compromised token is enough
to serve malicious script, or a fake "download" link, to every visitor.

**Fix:**
- Add a ruleset (or classic protection) on `master`: require a pull request,
  at least 1 approving review, the `Validate Hugo site` status check, and
  block force-pushes and deletion. Don't let bots bypass it.
- Add `.github/CODEOWNERS` covering at least `.github/`, `layouts/`,
  `static/js/`, `hugo.toml` and `package.json`, and require code-owner review.
- In the `github-pages` environment settings, restrict deployments to `master`.

### 2. Third-party scripts injected on every page (`b.sf-syn.com`)

**Where:** `layouts/partials/footer.html:111-113`

```html
<script>(function(){var sc=document.createElement('script');sc.async=true;
sc.src='https://b.sf-syn.com/badge_js?sf_id=3084679&variant_id=sf'; ...})();</script>
```

Three review-site badge loaders (SourceForge, Slashdot, TopBusinessSoftware)
pull dynamic JavaScript from `b.sf-syn.com` into every page, with full access
to the DOM, links and the analytics data layer. The response is dynamic, so it
cannot be pinned with Subresource Integrity, and a compromise of that vendor
(or of its ad/badge pipeline) runs arbitrary code on churchcrm.io — for
example rewriting the "Install" / "Download" links.

**Fix:** remove the three loaders and keep the plain text links that already
sit above them (`footer.html:102-108`), or use a static badge image hosted in
`static/` if the badge is wanted. Do not load executable third-party code for
a badge.

### 3. Bootstrap loaded from jsDelivr without Subresource Integrity

**Where:**
- `layouts/partials/head.html:255` — `bootstrap@5.3.3/dist/css/bootstrap.min.css`
- `layouts/_default/baseof.html:15` — `bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js`

Neither tag has `integrity` / `crossorigin`. If jsDelivr (or the npm package
it mirrors) serves altered content, that JavaScript runs on every page.

**Fix:** add the official hashes published on getbootstrap.com for 5.3.3
(verify them there before committing):

```html
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
      rel="stylesheet"
      integrity="sha384-QWTKZyjpPEjISv5WaRU9OFeRpok6YctnYmDr5pNlyT2bRjXh0JMhjY6hW+ALEwIH"
      crossorigin="anonymous">

<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"
        integrity="sha384-YvpcrYf0tY3lHB60NNkmXc5s9fDVZLESaAA55NDzOxhy9GkcIdslK1eN7N6jIeHz"
        crossorigin="anonymous" defer></script>
```

Alternatively, vendor the two files into `static/` and drop the CDN. Add a
Playwright or `check-metadata.mjs` assertion that every external
`<script src>` / stylesheet on jsdelivr carries `integrity`, so this doesn't
regress on the next Bootstrap bump.

### 4. Deploy workflow runs with an unscoped token and persisted credentials

**Where:** `.github/workflows/deploy.yml`

- There is no top-level `permissions:` block, so the `build` job gets the
  repository's default `GITHUB_TOKEN` permissions (write-all on older repos).
  That job runs `npm install`, third-party npm packages, Playwright's browser
  installer and repo scripts — all of which can read the token.
- `actions/checkout` defaults to `persist-credentials: true`, which writes the
  token into `.git/config` for every later step (both workflows).

**Fix:**

```yaml
# deploy.yml, top level
permissions:
  contents: read
```

(the `deploy` job already declares its own `pages: write` / `id-token: write`),
and in both `ci.yml` and `deploy.yml`:

```yaml
- uses: actions/checkout@... # v7
  with:
    fetch-depth: 0
    persist-credentials: false
```

Also set the repository's *Settings → Actions → Workflow permissions* to
"Read repository contents" so new workflows start least-privileged.

### 5. Unlocked npm dependencies in the deploy pipeline

**Where:** `.gitignore` ignores `package-lock.json`; both workflows run
`npm install --no-audit --no-fund`.

Every production deploy resolves the dependency tree fresh from the registry,
with no integrity hashes. A malicious publish of any transitive package lands
in the job that builds and uploads the production artifact (and, combined
with #4, can read the token).

**Fix:** stop ignoring `package-lock.json`, commit it, and replace
`npm install` with `npm ci` in both workflows. Dependabot already updates npm
weekly and will maintain the lockfile.

### 6. Hugo binary downloaded without checksum verification

**Where:** "Install Hugo" step in `ci.yml` and `deploy.yml`

```bash
wget -q ".../hugo_extended_${HUGO_VERSION}_linux-amd64.deb"
sudo dpkg -i "hugo_extended_${HUGO_VERSION}_linux-amd64.deb"
```

The `.deb` is installed as root with no integrity check; this binary builds
every page that ships.

**Fix:** pin the SHA-256 in the workflow and verify before installing:

```yaml
env:
  HUGO_VERSION: "0.165.0"
  HUGO_SHA256: "<sha256 from hugo_0.165.0_checksums.txt>"
...
  run: |
    f="hugo_extended_${HUGO_VERSION}_linux-amd64.deb"
    wget -q "https://github.com/gohugoio/hugo/releases/download/v${HUGO_VERSION}/$f"
    echo "${HUGO_SHA256}  $f" | sha256sum -c -
    sudo dpkg -i "$f"
```

(Or use a SHA-pinned setup action such as `peaceiris/actions-hugo`.) Keep the
version and hash in one place so the two workflows can't drift.

## Should fix (defence in depth)

| # | Item | Where | Suggested fix |
|---|------|-------|---------------|
| 7 | No Content Security Policy. GitHub Pages can't send headers, so nothing limits where scripts load from. | `layouts/partials/head.html` | Once #2 and #3 are done, add a `<meta http-equiv="Content-Security-Policy">` allowing `self`, `cdn.jsdelivr.net`, `www.googletagmanager.com`, Google Analytics endpoints, `fonts.googleapis.com`/`fonts.gstatic.com` and `cdn.churchcrm.io`. Inline scripts (gtag bootstrap, screenshots page, redirect page) need hashes or moving into `static/js/`. |
| 8 | Raw HTML is trusted from content and translations: `markup.goldmark.renderer.unsafe = true`, and `i18n … \| safeHTML` in `layouts/church-management-software/single.html:60-69`. Any merged Markdown or translation can ship `<script>`. | `hugo.toml`, i18n, `content/` | Rely on #1 (review) and add a CI check that fails on `<script`, `<iframe`, `on*=` attributes or `javascript:` in `content/**` and `i18n/*.toml`. |
| 9 | Production build trusts `https://cdn.churchcrm.io/manifest.json` at build time (`resources.GetRemote`). Values are auto-escaped, so it can't inject script, but it can change links/media on the screenshots, workflows and check-in pages. | `layouts/screenshots/`, `layouts/workflows/`, `layouts/church-check-in/` | Keep the CDN bucket's write access limited to the capture pipeline; optionally validate that `relativePath` matches `^[A-Za-z0-9/_.-]+$` before use. |
| 10 | No `/.well-known/security.txt`. | `static/` | Add `static/.well-known/security.txt` with `Contact: https://github.com/ChurchCRM/CRM/security/advisories/new`, `Policy: https://churchcrm.io/security.html` and an `Expires:` date. |
| 11 | Test server listens on all interfaces. | `scripts/serve-public.mjs:68` | `server.listen(PORT, '127.0.0.1', …)`. Test-only, low impact. |

## Checked and fine

- Every `target="_blank"` link carries `rel="noopener noreferrer"` (no reverse tabnabbing).
- JSON-LD blocks use `jsonify | safeJS`; Go's encoder escapes `<`, `>` and `&`, so
  titles/descriptions can't break out of the `<script>` tag.
- `static/js/conversion-tracking.js` only reads link attributes and calls `gtag`;
  no `innerHTML`, `eval` or URL-driven DOM writes.
- The screenshots page script reads `location.hash` only through a regex and
  `getAttribute` comparisons; no DOM injection.
- GitHub Actions are pinned to full commit SHAs and Dependabot updates them.
- `ci.yml` runs on `pull_request` (not `pull_request_target`) with `contents: read`.
- No secrets, tokens or credentials are committed.

## Not verifiable from here

Repository Actions settings (default workflow permissions, allowed actions),
GitHub Pages custom-domain/HTTPS enforcement, DNS (CAA records, DNSSEC) for
`churchcrm.io` and `cdn.churchcrm.io`, and 2FA enforcement for the
ChurchCRM organization. A maintainer with admin access should confirm these.
