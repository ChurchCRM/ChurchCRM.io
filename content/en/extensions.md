---
title: "Extensions — Plugins and Systems Built on ChurchCRM"
description: "ChurchCRM is built to be extended: plugins that install inside it, and whole systems churches and developers build on top of it — from MailChimp and OpenLP to a church heating system run from the event calendar."
date: "2026-12-07"
lastmod: "2026-12-07"
keywords: "churchcrm plugins, churchcrm extensions, churchcrm integrations, mailchimp, openlp, vonage, home assistant"
---

ChurchCRM is a platform, not just an app. Plugins install inside ChurchCRM to connect the tools your church already uses, and because ChurchCRM is open source with a REST API, churches and developers build whole systems on top of it. This page collects both.

---

## Plugins

These plugins ship with ChurchCRM and are managed from **Admin → Plugins**. Community plugins will be listed here as they are published.

{{< extensions group="plugins" >}}

---

## Systems Built on ChurchCRM

External systems connect to ChurchCRM from the outside — through its API and data — to do jobs ChurchCRM does not do itself.

{{< extensions group="systems" >}}

---

## Add Your Extension

Built a plugin or a system on ChurchCRM? Get it listed here.

Adding an entry is a data-only change: open a pull request against [this website's repository](https://github.com/ChurchCRM/ChurchCRM.io) that adds one object to [`data/extensions.json`](https://github.com/ChurchCRM/ChurchCRM.io/blob/master/data/extensions.json) with your project's name, kind (`core-plugin`, `community-plugin`, or `external-system`), author, URL, and a one-paragraph description. No template changes are needed — the cards on this page render straight from that file.
