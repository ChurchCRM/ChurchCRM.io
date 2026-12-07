# Testimonial permission audit

| Existing placement | Source and permission evidence | Publication decision |
| --- | --- | --- |
| `/testimonials.html` | The contributor wrote the story herself in a Discord DM on 2026-04-12, at the maintainer's 2026-04-09 request, for publication on the website, and the maintainer undertook to share the drafted post back with her for approval before it went live. | Documented. The record in data/testimonials.json covers this page. |
| `/blog/2026-04-12-missouri-church-testimonial.html` | Same submission and request as above; the article is the full version of the same story. | Documented. The record in data/testimonials.json covers this page. |

Status for both placements is **documented** (record entered 2026-11-28). Keep
the original submission and permission correspondence in restricted records.

## Add an approved quote

1. Choose exact wording that helps a church evaluate a workflow or understand
   what changed for the contributor. Confirm that the contributor approved
   the wording, any excerpt, the listed pages and any identifying details in
   the quote itself.
2. Add a record to [data/testimonials.json](../data/testimonials.json). Use the
   fields below. Add one string per approved paragraph, including for a
   single-sentence excerpt. For separately approved short and long versions,
   use separate records with the appropriate page scopes.
3. On an approved Markdown page, add `{{< testimonials >}}` where the quotes
   should appear. In a Hugo layout, call
   `{{ partial "testimonials.html" (dict "page" .) }}` with the page as context.
   Each placement renders eligible quotes in data-file order. Preview each
   placement on narrow and wide screens and check the displayed wording and credit.

| Field | Value |
| --- | --- |
| `source_ref` | Public-safe reference an authorized maintainer can use to locate the original submission in restricted records. |
| `quote` | Array of plain-text paragraphs with verbatim approved wording. |
| `permission.status` | `approved`, `pending`, or `revoked`. Only `approved` renders. Keep unapproved wording in restricted records. |
| `permission.record_ref` | Public-safe reference to the restricted approval record documenting the wording, placements, and any attribution. |
| `permission.pages` | Array of exact relative permalinks, such as `/testimonials.html`. Include a language prefix when applicable. |
| `permission.attribution` | Optional object. Set `status` to `approved` and `text` to the exact approved credit when the record covers that credit on every listed page. Omit this object when the quote is approved without credit. |

Only include public-safe data in this repository. Source and permission refs
are required for rendering and stay out of generated HTML. If permission is
withdrawn, set the status to `revoked` or remove the record, then verify that
the rebuilt pages no longer show the quote. If only the credit is withdrawn,
remove the attribution object and verify the quote remains eligible.
