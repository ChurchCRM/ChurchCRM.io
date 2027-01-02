---
title: "ChurchCRM on Docker: Easy Install, Benefits and Hosting Providers"
description: "Run ChurchCRM with Docker the easy way. Plain-words guide to what Docker is, the benefits and tradeoffs, and two paths: a confirmed hosting provider or your own server."
date: "2026-12-28"
lastmod: "2027-01-02"
layout: docker
keywords: "ChurchCRM Docker, church management software Docker, Docker Compose church software, self-hosted church software, PikaPods, Elestio, ChurchCRM hosting"
faqs:
  - q: "Do we need to understand Docker to use ChurchCRM?"
    a: >-
      Not if you choose a hosting provider. A provider such as PikaPods runs Docker for you, and you only sign in to ChurchCRM. Running it on your own server does take someone comfortable with a server, and our docs guide walks that person through each step.
  - q: "Is ChurchCRM on Docker still free?"
    a: >-
      The software is free and open source under the MIT license. The only cost is the place it runs: a provider's monthly plan, or the server you rent for yourself.
  - q: "Where does our church data live?"
    a: >-
      With a provider, your church's data lives in the copy of ChurchCRM the provider runs for you. On your own server, it lives on that server. Either way, the records belong to your church, and administrators can export everything.
  - q: "Who keeps ChurchCRM up to date?"
    a: >-
      With a managed provider, the provider looks after updates. On your own server, updates are yours: you pull the new image and restart, following the Docker guide.
  - q: "Can we move later from a provider to our own server, or the other way?"
    a: >-
      Yes. Your data can be exported from one place and brought to the other, so the choice is not permanent.
  - q: "Which provider is closest to our church?"
    a: >-
      Pick the region nearest your congregation, so pages load quickly. PikaPods places churches in the US or the EU. Elestio offers many more regions across many cloud providers.
---

ChurchCRM is free, open-source church management software, and Docker is one of the most popular ways to run it. This page explains Docker in plain words, shows the honest benefits and tradeoffs, and points you to one of two clear paths.

**The short answer:** if your church has no technical volunteer, choose a hosting provider that runs ChurchCRM with Docker for you. If someone at your church is comfortable with a server, run our official Docker package on a server of your own.

<div style="display:flex;flex-wrap:wrap;gap:12px;margin:20px 0 8px">
<a class="btn-ed" href="#provider">Use a hosting provider</a>
<a class="btn-ed" href="#own-server">Run it on your own server</a>
</div>

## What Docker is, in plain terms

Think of Docker as a shipping container for software. ChurchCRM, and everything it needs to run, is packed into one sealed box (called an image). Any server that can open the box runs ChurchCRM the same way, no matter what else is on that server.

You do not need to know how the box is built. The ChurchCRM team publishes the official image, called `churchcrm/crm`, on [Docker Hub](https://hub.docker.com/r/churchcrm/crm), together with a ready-made Compose file that starts ChurchCRM and its database together.

## Why churches like running ChurchCRM in Docker

- **Same result everywhere.** What works on one server works on another, so there are fewer surprises.
- **No database screen.** You fill in a few settings, Docker creates the database from them, and the setup wizard stays closed.
- **Simple updates.** To move to a new release, you fetch the new image and restart it.
- **Easy to move.** Your church can start with a provider and move to its own server later, or the reverse.
- **Your data stays yours.** Your records stay in a database your church controls and can export.

## Honest tradeoffs

- **You still need somewhere to run it.** Docker is not a hosting service. You need a server of your own, or a provider that runs Docker for you.
- **Updates are yours unless a provider manages them.** On your own server, someone has to apply updates and check that backups work.
- **A little technical comfort helps on your own server.** A provider removes that need.

## Two ways to run ChurchCRM with Docker

| | Hosting provider | Your own server |
| --- | --- | --- |
| Best for | Churches without technical staff | Churches with someone comfortable running a server |
| Who sets up Docker | The provider | You |
| Updates and backups | The provider handles updates; on PikaPods, your church connects its storage and enables backups (see each provider below) | Your job |
| Where to start | [Providers below](#provider) | [Own-server steps](#own-server) |

<h2 id="provider">Path 1: use a Docker hosting provider</h2>

These providers have confirmed that they run ChurchCRM with Docker, and installs from them already show up in our install reports. They are independent companies, and the ChurchCRM project does not provide hosting itself.

Deploy near your church. A nearby region means pages load faster for your staff and members, so the closest region is the best place to start.

### PikaPods

**[PikaPods](https://www.pikapods.com/apps/churchcrm)** runs ChurchCRM for you and has been live since December 2026.

- **Regions:** United States or European Union.
- Your copy is ready in about a minute, with no setup wizard and no database step.
- Updates are tested before they reach your copy.
- Nightly backups can go to storage your church controls once you turn them on.
- You can use your own domain name with a free security certificate.

<div style="border:1px solid rgba(21,25,30,0.15);border-radius:12px;padding:20px 24px;margin:16px 0 8px;max-width:560px">
<p style="margin:0 0 4px"><strong>PikaPods</strong></p>
<p style="margin:0 0 14px">Best first choice for churches in the United States or Europe that want ChurchCRM running right away.</p>
<a class="btn-ed" href="https://www.pikapods.com/apps/churchcrm">Open ChurchCRM on PikaPods</a>
</div>

PikaPods shares part of its ChurchCRM hosting revenue with the project, at no extra cost to you.

### Elestio

**Elestio** has confirmed a fully managed ChurchCRM service, built on our production Docker Compose setup with MariaDB 11.4. Its ChurchCRM page is going live soon, and installs from Elestio already appear in our reports.

- **Regions:** 100+ regions across 11 cloud providers, so it can place a church close to almost anywhere.
- Elestio gives each service its own dedicated server and handles the installation.
- Daily backups with restore from a dashboard, security certificates, and software updates in a weekly window you choose.

When Elestio's ChurchCRM page is live, this page will link to it. Until then, churches outside the US and Europe can use the own-server path below.

### Which provider first?

| Where your church is | Start with |
| --- | --- |
| United States | PikaPods, US region |
| Europe | PikaPods, EU region |
| Elsewhere in the world | Elestio, in the region nearest you, once its page is live; or your own server |

Browse every hosting option, including one-click installers and free nonprofit hosting, on the **[hosting page](/hosting.html)**.

<h2 id="own-server">Path 2: run it on your own server</h2>

If your church has a technical volunteer, or you simply want everything under your own roof, the official Docker package is a supported way to run ChurchCRM for a real church. The steps, in short:

1. **Rent a small server** (often called a VPS) from any company you like, in a region near your church. Check the [system requirements](https://docs.churchcrm.io/installation/system-requirements).
2. **Install Docker** on it.
3. **Download our Compose stack** from the documentation and fill in a few settings, such as your database password.
4. **Start it.** Docker creates the database and starts ChurchCRM.
5. **Secure it.** Follow the [Securing Your Installation](https://docs.churchcrm.io/installation/securing-your-installation) guide, then set up regular backups.

The exact commands and files live in the **[Docker installation guide](https://docs.churchcrm.io/installation/docker)**, which we keep current. That guide is the source of truth for the technical steps.

## Keep going

- **[Docker installation guide](https://docs.churchcrm.io/installation/docker)**: step-by-step setup and upgrades.
- **[Docker Hub image page](https://hub.docker.com/r/churchcrm/crm)**: the official `churchcrm/crm` image.
- **[Install page](/install.html)**: every way to install ChurchCRM.
- **[Hosting page](/hosting.html)**: every place ChurchCRM can run.
- **[Live demo](/demo.html)**: try ChurchCRM with sample data before you choose.
