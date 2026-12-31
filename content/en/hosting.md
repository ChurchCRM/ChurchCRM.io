---
title: "Where to Host ChurchCRM"
description: "The places that can run ChurchCRM, in plain words: try the demo, install in one click, have a service set it up for you, free hosting for nonprofit churches, or run your own server."
date: "2026-12-06"
lastmod: "2026-12-28"
keywords: "ChurchCRM hosting, deploy ChurchCRM, Softaculous, Installatron, PikaPods, RepoCloud, Weeny Cloud, free nonprofit hosting, Docker"
---

ChurchCRM is free, open-source software (MIT license). It costs nothing to download or use, in 50 languages, for your people, families, groups, events, attendance, and giving and financial tracking.

What your church needs is a place for it to run. That place usually costs a few dollars a month. This page lists the choices, easiest first.

## The short answer

If your church has no technical staff, start with PikaPods or, if you already pay for web hosting, a one-click installer such as Softaculous or Installatron. Both routes have ChurchCRM running with almost no work from you.

| Choice | Best for | Cost | Who looks after the server |
| --- | --- | --- | --- |
| Softaculous | Churches that already pay for web hosting | Included with your hosting | Your hosting company |
| Installatron | Churches that already pay for web hosting | Included with your hosting | Your hosting company |
| PikaPods | Running right away, with no server to look after | From US$2.35 a month | PikaPods |
| RepoCloud | Your own server, with the install done for you | See RepoCloud for current pricing | You |
| Weeny Cloud | A one-click deploy on a small server of your own, with a short setup to finish | US$8 a month for the 4 GB plan | You |
| InterServer | Verified nonprofit churches in the United States | Free hosting account; a domain name is separate | InterServer |
| [Docker](/docker.html) | Churches with someone who can look after a server | The cost of your server | You |
| Your own server (VPS) | Full control over the setup | The cost of your server | You |

---

## Start with the demo

Before choosing a host, try the **[live demo](/demo.html)**. It makes a private, temporary copy of ChurchCRM just for you, filled with made-up information, so you can click around and see how the software fits your church. Nothing to install and nothing to pay for.

---

## The easy way: one click

These services have ChurchCRM running for you with almost no work. They set up the database for you, so there is no screen where you type in database details.

### Softaculous

If your church already pays for web hosting, check whether its control panel includes **Softaculous**, a one-click installer found in many hosting accounts.

Softaculous carries the current ChurchCRM release. You fill in a short form, and it sets up the files and the database (the place where ChurchCRM keeps your church's information) for you. The [Softaculous install guide](https://docs.churchcrm.io/installation/softaculous) walks through it step by step.

### Installatron

If your church already pays for web hosting, check whether its control panel includes **Installatron**, a one-click installer offered by many hosting companies.

Installatron carries the current ChurchCRM release. You fill in a short form, and it sets up the files and the database (the place where ChurchCRM keeps your church's information) for you.

### PikaPods

**[PikaPods](https://www.pikapods.com/apps/churchcrm)** is a hosting service built for open-source software like ChurchCRM. It starts at US$2.35 a month, and your copy is ready in about a minute.

<div style="border:1px solid rgba(21,25,30,0.15);border-radius:12px;padding:20px 24px;margin:16px 0 8px;max-width:560px">
<p style="margin:0 0 4px"><strong>PikaPods</strong></p>
<p style="margin:0 0 14px">From US$2.35 a month. Your copy of ChurchCRM is ready in about a minute, and PikaPods looks after the server for you.</p>
<a class="btn-ed" href="https://www.pikapods.com/apps/churchcrm">Open ChurchCRM on PikaPods</a>
</div>

PikaPods looks after the running of it: updates are tested before they reach your copy, and nightly backups can go to storage you control once you turn them on. You can use your own domain name with a free security certificate.

It suits a church that wants ChurchCRM running right away, with no server to look after at all.

---

## Have it set up on a server of your own

### RepoCloud

**[RepoCloud](https://repocloud.io/details/churchcrm/)** gives your church its own small private server, with full access to it (root SSH). RepoCloud's assistant installs ChurchCRM on that server for you, following our own installation guide.

After the install, looking after the server is up to you. It suits a church that wants its own server and has someone comfortable looking after one, but would rather not do the install itself.

### Weeny Cloud

**[Weeny Cloud](https://weeny.cloud/deploy/churchcrm)** starts ChurchCRM on a small private server with one click. The 4 GB plan is US$8 a month, and your church's data, settings, and photos stay in place when the server restarts.

The deploy installs ChurchCRM 7.8.8 today, and upgrading to the current release from there is supported. This route still uses ChurchCRM's setup wizard: the [Weeny Cloud recipe](https://weeny.cloud/recipes/churchcrm) walks through the screens, including where to find the database password the wizard asks for. Our [VPS and cloud guide](https://docs.churchcrm.io/installation/vps-cloud) covers this setup.

### InterServer

**[InterServer](https://www.interserver.net/webhosting/non-profit-hosting.html)** offers its standard web hosting free to churches in the United States that are verified nonprofit organizations (501(c)(3)).

The free offer covers the hosting account. A domain name is separate if your church does not already own one. Be ready to show proof of your church's nonprofit status, and check the needs below before you install.

---

## Run it on your own server

### Docker

ChurchCRM publishes an official Docker package, and the setup we document is a supported way to run ChurchCRM for a real church.

You provide a few settings, and Docker creates the database for you from those settings. The [Docker guide](https://docs.churchcrm.io/installation/docker) covers the setup. Our [Docker page](/docker.html) explains Docker in plain words and compares hosting providers by region with running it yourself.

### Your own server

You can also rent a small private server (often called a VPS) and follow the [self-hosted installation guide](https://docs.churchcrm.io/installation/self-hosted).

Once it is running, the [Securing Your Installation](https://docs.churchcrm.io/installation/securing-your-installation) guide covers how to put it on the internet safely.

---

## What every choice needs

Whichever way you pick, the place ChurchCRM runs needs:

- PHP 8.4 or newer
- MySQL 8.4 or newer, or MariaDB 10.11 or newer

The full list is on the [system requirements](https://docs.churchcrm.io/installation/system-requirements) page. If you are asking a hosting company before signing up, those two lines are the questions to ask.

Ready to install? The **[install page](/install.html)** walks through each method, and the **[support page](/support.html)** explains how to get help along the way.
