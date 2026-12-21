---
title: "How to host ChurchCRM for under $5 a month"
date: 2027-01-12
draft: false
description: "ChurchCRM is free. The only cost is hosting, and it can be a few dollars a month: one-click managed hosting on PikaPods from $2.35 a month, Docker on a small server of your own, or Softaculous on hosting your church already has."
summary: "The software costs nothing. The place it runs can cost less than a coffee: managed hosting from $2.35 a month with updates handled, a small server you control with Docker, or the hosting account your church already pays for. Here is what each route asks of you."
author: "ChurchCRM Team"
keywords: "cheap church software hosting, ChurchCRM hosting cost, PikaPods ChurchCRM, Docker church software, Softaculous ChurchCRM, free church management software"
categories: ["Moving to ChurchCRM"]
tags: ["Technical volunteer", "New to ChurchCRM"]
format: ["How-to guide"]
featured_image: "/images/blogs/hosting-under-five-dollars.png"
featured_image_alt: "Hosting ChurchCRM for under $5 a month: the People dashboard, running on hosting that costs a few dollars a month while the software itself stays free."
social_image: "/images/blogs/hosting-under-five-dollars.png"
social_image_alt: "Hosting ChurchCRM for under $5 a month: the People dashboard, running on hosting that costs a few dollars a month while the software itself stays free."
---

Ask for a price on church software and the quotes usually come back the same way: so much per member, per month, forever, growing every time your congregation does. ChurchCRM works differently. The software is free, with no license fee, no subscription, and no per-member charge. The only cost is hosting, the place on the internet where ChurchCRM runs. And that place can cost a few dollars a month.

This post walks through the three routes churches actually use, what each one costs, and, just as honestly, what each one asks of your church.

## Route 1: one-click managed hosting on PikaPods

This is the route for churches with nobody who wants to look after a server. On PikaPods, ChurchCRM is set up for you: you create an account, start ChurchCRM, and sign in, usually in under a minute. There is no setup screen asking you to connect a database, because the technical parts are connected before you start.

Hosting starts at $2.35 a month, billed hourly, and you can stop at any time. Updates are PikaPods' job: each new version of ChurchCRM is tested by the platform before it reaches your church, so nobody has to watch for releases.

One job stays yours. Backups can run nightly, but they go to storage your church controls, and they are not on until you connect it. On day one, connect an S3-compatible storage account, turn backups on, and check that the first one lands. PikaPods also shares part of its ChurchCRM hosting revenue with the project, at no extra cost to you.

## Route 2: Docker on a small server of your own

If your church has someone comfortable with a server, or simply likes everything under its own roof, this route rents a small virtual server from any provider and runs ChurchCRM's official Docker image on it. Small servers like this are rented by the month, and the smallest sizes typically cost a few dollars, in the same range as the managed route above.

The trade is time instead of service. Updates are your job: when a new version of ChurchCRM comes out, whoever looks after the server pulls the new image and restarts. Backups are your job too, on whatever schedule you set. In return you get direct control of the machine and the data on it, and the same free software.

## Route 3: Softaculous on hosting your church already has

Many churches already pay for a shared hosting account for their website, and a good number of those accounts include Softaculous, a one-click installer. If yours does, ChurchCRM installs from that panel in a few clicks, with its configuration written for you, and again there is no database setup screen to face. For a church that already has the hosting account, this route can add nothing at all to the monthly bill.

Keeping it current is a short job in the same panel when new versions arrive, and backups are the church's responsibility, so check what your host includes and keep your own copies as well.

## Who does what, in one view

- **PikaPods:** the platform installs, updates, and looks after the server. Your church connects its own backup storage and uses the software.
- **Your own server with Docker:** your church, or your volunteer, installs, updates, and backs up. You control everything.
- **Softaculous on shared hosting:** the installer sets ChurchCRM up. Your church keeps it updated and keeps its own backups.

Whichever route you pick, the records belong to your church, and your files and database stay open to you, so a church can start on one route and move to another later, taking everything with it.

![ChurchCRM running and ready: the People dashboard your office opens every day](https://cdn.churchcrm.io/screenshots/en/desktop/dashboard-people.png)

## One small print worth knowing

If you go the own-server or shared hosting route, ChurchCRM needs a few technical things in place: PHP 8.4 or newer, and MySQL 8.4 or newer, or MariaDB 10.11 or newer. The managed route handles all of that for you. The install page lists the full requirements and the step-by-step guide for every route.

## Start here

Every route in this post, with its guide, is on one page: [the ChurchCRM install page](https://churchcrm.io/install.html). It also links to the free live demo, so you can look around the software first and choose the hosting afterwards. Free software, a few dollars of hosting, and your church's records in your church's hands.
