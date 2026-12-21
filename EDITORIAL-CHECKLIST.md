# How to write a ChurchCRM blog post

This guide replaces and extends the old editorial checklist. It is the whole job in one place: what a post is, how it is tagged, when it is dated, what its images are, how it reads, and what ships with it. The claim review rules from the old checklist are kept in full at the end, because every factual claim in a post still has to pass them.

A blog post exists to help a church person find and solve their problem. Write for the person doing the job: the treasurer in January, the secretary on Monday morning, the volunteer coordinator on Saturday night. If a post does not help one of them do one thing, it is not ready.

## The shape of a post

- One post, one job. Say what the reader will be able to do by the end, early, in plain words.
- How-to guides walk the job step by step, in the order the reader does it, using the words on the screen in ChurchCRM.
- Every post ends by pointing somewhere useful: the live demo (https://churchcrm.io/demo.html) to try it, or the install page (https://churchcrm.io/install.html) to get it. Never link a post straight to a vendor or host page.
- Screenshots inside the post come from the current screenshot library (https://cdn.churchcrm.io/screenshots/en/desktop/ and the matching locale folders). Use real screens of the real software.

## Tagging: persona and workflow only

Posts are filed by who is reading and what they are trying to do. Never by technology.

Frontmatter carries three things:

```yaml
categories: ["Member records & directory"]   # the workflow, 1 (at most 2)
tags: ["Office admin & secretary"]           # the persona, 1 (at most 2)
format: ["How-to guide"]                     # exactly 1
```

**Workflows (categories).** Pick the shelf the reader would look on:

- Year-end giving & receipts
- Check-in & big days
- Scheduling volunteers
- Welcoming visitors & follow-up
- Member records & directory
- Events & calendar
- Moving to ChurchCRM
- Keeping data safe
- Releases & updates (release news with no single task home)
- Stories & community (stories and project news)

**Personas (tags).** Pick who the post is for:

- Pastor
- Treasurer & finance team
- Office admin & secretary
- Volunteer coordinator
- Sunday school & kids ministry
- Technical volunteer
- New to ChurchCRM

**Format.** Exactly one of: How-to guide, Release note, Story, Announcement.

Rules that do not bend:

- Every post gets at least one workflow and at least one persona. No exceptions, no untagged posts.
- A post that teaches a task step by step is a how-to, and it must carry `format: ["How-to guide"]`. If it has steps, it is a guide, whatever its title says.
- No technology terms as labels: no API, 2FA, UI, infrastructure, plugins, self-hosted, export, settings, kiosk, data, design, or features. A post about two-factor authentication is filed under Keeping data safe, for the Office admin and the Technical volunteer, because that is where its reader looks.
- No new category or persona without George's agreement. The lists above are closed. If a post fits nowhere, it probably covers two jobs; split it or pick the closer shelf.
- One form per word: the lists above give the exact spelling and case. Copy them, do not retype them from memory.
- Language is never a tag. A post in French takes the same values as an English post; its language is the page's language.

## Dates: one post per day, weekly rhythm

- **Maximum one post per day.** No two posts ever share a calendar date. Check the existing dates in `content/en/blog` before picking one.
- **Dates only move forward, never back.** A post's date may be pushed later, never earlier.
- The blog runs on a **weekly cadence**: one post per week, future-dated, merged ahead of time. The site rebuilds daily and publishes each post on its date.
- Never bunch. Three posts in one week and none for a month makes the blog look new and thin, which is the thing we are fixing. If a second post is ready early, date it into the next free week.
- Release notes are the one exception to spreading: a release note stays within a few days of its release. Everything else is evergreen and takes the next free weekly slot.
- A post's URL contains its date (`/blog/YYYY-MM-DD-slug.html`), and the file name carries the same date. If a published post ever has to move dates, it needs a Hugo alias from the old URL, and any post whose URL has already been shared on social or from another site does not move at all.

## Images: built from the masters, real screenshots only

- The hero image is built from **Lindsay's Canva Feature Notice landscape master (1200x630)**. The social card is built from the **Feature Notice portrait master**. Duplicate the master, change only the text and the screenshot inside its existing boxes, and export. If the words do not fit, shorten the words. Never move or resize the master's layout.
- The screenshot inside the card is a **real screenshot** of ChurchCRM, from the current screenshot library. Never an AI mockup, never a generated screen, never a stock photo standing in for the software.
- Our Canva account is Free and its resize quota is used up. **Never resize a design.** Duplicate a master that is already at the target size and edit the copy.
- Set both frontmatter fields, with alt text that says what the image shows:
  - `featured_image` and `featured_image_alt`
  - `social_image` and `social_image_alt` (the 1200x630 image link previews use; it may be the same file as the hero)
- A post does not publish without its hero. There is no "add the image later."

## Voice and copy

- Simple, plain language for church staff and volunteers who are not technical. Short sentences. The words a secretary would use, not the words a developer would use.
- Positive facts only. Say what ChurchCRM does. Do not list negatives, ours or anyone else's.
- No hardcoded numbers: no counts of contributors, issues, downloads, or installs, and no version presented as the current or latest release. A post may name the release a feature arrived in; it may not say "the new version" about anything that will age. Use durable words ("churches around the world", "49 languages" only while it is true and checked against the current release).
- No em dashes. Use a comma, a colon, or a second sentence.
- Free means the software is free (MIT). Hosting costs a few dollars a month and is the church's own arrangement; say so plainly when cost comes up, and never present a host's price as ChurchCRM's.
- ChurchCRM has no built-in payment processing and no native mobile app. Giving is giving and financial tracking. Do not claim otherwise, in any wording, in any language.
- Every locale edition of a post carries the same claims, translated. A fix to a claim goes into every locale in the same change.

## Social: the post ships with its shares

- Every post is prepared with its social copy before its week: a Facebook post, an Instagram post, an X post, and a LinkedIn draft for George. The card image for social is the post's social card from the portrait master.
- **George sees the image before anything is scheduled.** No image goes out unseen.
- Blog shares link to the post itself. Campaign posts keep pointing at the install page, per the standing campaign rule.
- LinkedIn is always a draft handed to George; he posts it himself. Blog-link posts on X are also his to post by hand.
- Hashtags: LinkedIn 5 (#ChurchTech #ChurchLife #ChurchCRM #ChurchCommunity #Discipleship), Instagram 5 (#ChurchTech #ChurchLife #ChurchCRM #ChurchCommunity #ChurchGrowth), Facebook 3 (#ChurchTech #ChurchLife #ChurchCRM), X 1 to 2. No #OpenSource.

## Before you open the PR

- [ ] Title, description, and summary written; description under the length the templates expect
- [ ] One workflow category, one or two persona tags, one format, spelled exactly as listed above
- [ ] How-to posts carry `format: ["How-to guide"]`
- [ ] Date is a day no other post uses, in the weekly rhythm, and the file name matches it
- [ ] Hero and social images built from the masters, real screenshot inside, both frontmatter fields and alt text set
- [ ] Screenshots in the body are current library captures
- [ ] Demo or install link at the end; no vendor links
- [ ] Social copy (Facebook, Instagram, X, LinkedIn draft) prepared, image ready to show George
- [ ] Every factual claim checked against the claim review below
- [ ] The site builds and the blog listing check passes

## Claim review (carried over from the editorial checklist, unchanged in substance)

- Verify features and workflows against the [latest ChurchCRM release](https://github.com/ChurchCRM/CRM/releases/latest) and its tagged source. Check permissions, setup and dependencies. Describe giving, deposits, pledges and reports, and use ministry groups and volunteer opportunity sign-ups for volunteer capabilities.
- Link to the [current system requirements](https://docs.churchcrm.io/installation/system-requirements). ChurchCRM is self-hosted. An independent provider's plan and resources determine hosting cost and capacity. Only the latest release is supported, and security fixes ship in new releases. Check the [security policy](https://github.com/ChurchCRM/CRM/blob/master/SECURITY.md).
- Direct vulnerability reports privately to [GitHub Security Advisories](https://github.com/ChurchCRM/CRM/security/advisories/new). Congregation records live on the church's installation. The project does not centrally collect them. Administrator-configured integrations may transmit data to providers. Product telemetry uses PostHog at the Default level, which is active out of the box on new installs and sends lifecycle events, failures, and system information; the Full level adds page views, and church data is never collected. Review public website analytics independently.
- Verify demo behavior and count families and people, including individual records, in the released [demo fixture](https://github.com/ChurchCRM/CRM/blob/master/src/admin/demo/people.json). Use the approved rounded counts of 60+ families and 230+ people in the private, temporary Softaculous demo with full administrator access.
- Recheck any rounded star or release threshold against [GitHub](https://github.com/ChurchCRM/CRM). Keep 50,000+ as a conservative lifetime download total, including historical distribution. Describe use by congregations around the world and contributors from six continents. ChurchCRM has roots in the ChurchInfo project from the 1990s.
- Describe ChurchCRM as free and open source under the MIT License, with no software license or subscription fees. "Most Discord questions are answered within hours" is a description of typical community support.
- Verify locale coverage against the release. Update every existing translation of a shared claim, including titles, descriptions, FAQ answers, structured data, and reusable UI. Check blog archives and `llms.txt` for conflicting claims. Build the site and review the rendered pages in each affected locale.
