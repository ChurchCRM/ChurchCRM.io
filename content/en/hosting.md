---
title: "Where to Host ChurchCRM"
description: "The ways to run ChurchCRM: try the demo, install in one click with Softaculous, deploy on PikaPods or RepoCloud, use free nonprofit hosting, or run it on your own server."
date: "2026-12-06"
lastmod: "2026-12-16"
keywords: "ChurchCRM hosting, deploy ChurchCRM, Softaculous, PikaPods, RepoCloud, free nonprofit hosting, Docker"
---

ChurchCRM is free software. The software itself costs nothing, in 49 languages, with people, families, groups, events, attendance, and giving and financial tracking. What a church needs is a place to run it. Hosting usually costs a few dollars a month, and there are several good routes, from the quickest one-click install to running your own server. This page walks through them in that order.

---

## Start with the demo

Before choosing a host, try the **[live demo](/demo.html)**. It creates a private, temporary ChurchCRM instance just for you, so you can click around with fictional data and see how the software fits your church. Nothing to install and nothing to pay for.

---

## One-click install on hosting you already have

If your church already has shared web hosting, check whether it includes **Softaculous**, the one-click app installer found in many hosting control panels. Softaculous carries the current ChurchCRM release, so installing is a short form instead of a manual upload: choose ChurchCRM, say where it should live, and the installer sets up the files and the database. The [Softaculous install guide](https://docs.churchcrm.io/installation/softaculous) walks through it step by step.

---

## Deploy on a managed app platform

ChurchCRM is listed on **[RepoCloud](https://repocloud.io/details/churchcrm/)**, a platform that runs open-source apps for you. You pick ChurchCRM from their catalog and deploy it there, and RepoCloud looks after the server side: the machine, the web address, and HTTPS. It suits a church that wants its own running copy without administering a server itself.

ChurchCRM is also on **[PikaPods](https://www.pikapods.com/apps/churchcrm)**, a platform built for running open-source apps in one click. PikaPods sets ChurchCRM up for you, ready in about a minute, and looks after the running of it: updates are tested by the platform before they reach your copy, nightly backups go to storage you control once you set them up, and you can use your own domain name with a free security certificate. It suits a church that wants ChurchCRM running right away, with no server to administer at all.

---

## Free hosting for churches

**[InterServer](https://www.interserver.net/webhosting/non-profit-hosting.html)** offers its standard web hosting free to verified 501(c)(3) nonprofit organizations, and a church that qualifies can run ChurchCRM on it. The free offer covers the hosting account; a domain name is separate if your church does not already own one. Be ready to verify your church's nonprofit status with InterServer, and check the server meets the requirements below before you install.

---

## Run it yourself with Docker or a VPS

Comfortable running a server? ChurchCRM publishes an official Docker image, `churchcrm/crm`, and the [Docker guide](https://docs.churchcrm.io/installation/docker) covers the setup. One honest note: Docker is not the route we recommend for a production church system. Most churches are better served by one of the options above, where looking after the server is simpler. A VPS with a standard web stack works too, following the [self-hosted installation guide](https://docs.churchcrm.io/installation/self-hosted). Once it is running, the [Securing Your Installation](https://docs.churchcrm.io/installation/securing-your-installation) guide covers how to put it on the internet safely.

---

## What every route needs

Whichever route you pick, the server needs:

- PHP 8.4 or newer
- MySQL 8.4 or newer, or MariaDB 10.11 or newer

The full list is on the [system requirements](https://docs.churchcrm.io/installation/system-requirements) page. If you are asking a host before signing up, those two version numbers are the questions to ask.

Ready to install? The **[install page](/install.html)** walks through each method, and the **[support page](/support.html)** explains how to get help along the way.
