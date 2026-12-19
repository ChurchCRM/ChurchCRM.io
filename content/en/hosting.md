---
title: "Where to Host ChurchCRM"
description: "The ways to run ChurchCRM: try the demo, install in one click with Softaculous, deploy on PikaPods or RepoCloud, use free nonprofit hosting, or run it on your own server."
date: "2026-12-06"
lastmod: "2026-12-18"
keywords: "ChurchCRM hosting, deploy ChurchCRM, Softaculous, PikaPods, RepoCloud, free nonprofit hosting, Docker"
---

ChurchCRM is free software. The software itself costs nothing. It helps you keep track of people, families, groups, events, attendance and giving. What a church needs is a place to run it. Hosting costs depend on the provider and plan. Choose a route that fits the help and hosting your church already has.

---

## Start with the demo

Before choosing a host, try the **[live demo](/demo.html)**. It creates a private, temporary ChurchCRM instance just for you, so you can click around with fictional data and see how the software fits your church. Nothing to install and nothing to pay for.

---

## One-click install on hosting you already have

If your church already has shared web hosting, check whether it includes **Softaculous**, the one-click app installer found in many hosting control panels. Softaculous carries the current ChurchCRM release, so installing is a short form instead of a manual upload: choose ChurchCRM, say where it should live, and the installer sets up the files and the database. The [Softaculous install guide](https://docs.churchcrm.io/installation/softaculous) walks through it step by step.

---

<section class="hosting-option">

## Let PikaPods run ChurchCRM for you

PikaPods sets up ChurchCRM and connects the database for you. Hosting starts at {{< hosting-fact "pikapods_price" >}} per month. It includes tested updates, the option to use your own domain with HTTPS, and nightly backups to storage you control once you set them up. PikaPods shares part of its ChurchCRM hosting revenue with the project at no extra cost to you.

<a class="btn-ed" href="https://www.pikapods.com/apps/churchcrm">Visit PikaPods</a>

</section>

---

## Deploy ChurchCRM on RepoCloud

ChurchCRM is also listed on [RepoCloud](https://repocloud.io/details/churchcrm/). RepoCloud provisions a dedicated virtual server with full administrator access over SSH. Your church controls the server and is responsible for looking after ChurchCRM, including updates and application backups. This suits a church with technical help.

---

## Free hosting for churches

**[InterServer](https://www.interserver.net/webhosting/non-profit-hosting.html)** offers its standard web hosting free to verified 501(c)(3) nonprofit organizations, and a church that qualifies can run ChurchCRM on it. The free offer covers the hosting account; a domain name is separate if your church does not already own one. Be ready to verify your church's nonprofit status with InterServer, and check the server meets the requirements below before you install.

---

## Run it yourself with Docker or a VPS

If someone can look after your server, you can use the official Docker image (`{{< hosting-fact "docker_image" >}}`) and the current [Docker Compose guide](https://docs.churchcrm.io/installation/docker). It connects the database and skips the setup wizard.

If you prefer to install the files yourself, follow the [manual cPanel guide](https://docs.churchcrm.io/installation/cpanel-shared-hosting) or the [self-hosted server guide](https://docs.churchcrm.io/installation/self-hosted). These routes require you to create a database and connect it in the setup wizard. The [Securing Your Installation](https://docs.churchcrm.io/installation/securing-your-installation) guide explains how to publish your installation securely.

---

## What every route needs

Choose a host with:

- PHP {{< hosting-fact "php" >}} or newer
- Supported MySQL {{< hosting-fact "mysql" >}} or newer, or MariaDB {{< hosting-fact "mariadb" >}} or newer

The full list is on the [system requirements](https://docs.churchcrm.io/installation/system-requirements) page. If you are asking a host before signing up, ask about these requirements.

Ready to install? The **[install page](/install.html)** walks through each method, and the **[support page](/support.html)** explains how to get help along the way.
