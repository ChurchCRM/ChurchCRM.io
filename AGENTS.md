# Website agent entry point

Load only the task card you need:

- [Blog posts](.agents/skills/blog-post/SKILL.md): published facts, Hugo handoff and checks.
- [SEO URLs](.agents/skills/seo-url/SKILL.md): canonical URLs, hreflang and intentional .html policy.
- [Analytics](.agents/skills/analytics/SKILL.md): existing event/conversion contracts.

**Images:** current product screenshots and videos are always linked from
`https://cdn.churchcrm.io` (`layouts/partials/cdn-shot.html`). Never copy,
download or build-time process them into this repo, even when an issue asks for
local or responsive versions; do not change tests to accept a local copy.
Size variants belong in the CDN capture pipeline.
Only website-owned artwork (blog art, brand, favicons, social card) and
historical screenshots the pipeline cannot recreate live in `static/`.

[README.md](README.md), the archetype and executable templates/checks own current
site behavior; verify volatile claims rather than treating MEMORY.md as live data.
Read [the AI operating model](https://github.com/ChurchCRM/CRM/blob/master/docs/contributing/ai-operating-model.md) for ownership: ChatGPT
writes marketing/SEO drafts; Codex/Copilot implements scoped integration; Claude
handles complex engineering/docs; CodeRabbit reviews where configured.
Use approved public-safe writing guidance; never copy private marketing strategy here.
Do not assume role assignment authorizes publication or changes release policy.
