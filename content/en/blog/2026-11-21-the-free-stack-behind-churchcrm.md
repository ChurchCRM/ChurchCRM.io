---
title: "The Free Stack Behind ChurchCRM"
date: 2026-11-21
aliases:
  - /blog/2026-11-28-the-free-stack-behind-churchcrm.html
draft: false
description: "ChurchCRM runs on free tiers from GitHub, Docker, CodeRabbit, and PostHog, with free tools for website analytics, social scheduling, design, community support, and one-click installs. Here is the stack that keeps a volunteer project free for every church."
summary: "The free SaaS tools that let a volunteer-maintained ChurchCRM stay free for churches worldwide."
author: "George Dawoud"
keywords: "open source SaaS, free tiers for open source, ChurchCRM infrastructure, GitHub Actions, Docker Hub, CodeRabbit, PostHog, Google Analytics, Metricool, Canva, Discord, Softaculous"
categories: ["Stories & community"]
tags: ["Technical volunteer"]
format: ["Story"]
featured_image: "/images/blogs/free-stack-social-1200x630.png"
featured_image_alt: "Thank you to the free SaaS tools powering ChurchCRM"
social_image: "/images/blogs/free-stack-social-1200x630.png"
social_image_alt: "The free stack behind ChurchCRM: GitHub, Docker, CodeRabbit, PostHog"
---

ChurchCRM stays free for every church because a set of companies and projects give open-source work real free tiers.

Without them, a volunteer-maintained project could not run a full CI matrix on every pull request, keep 49 languages in sync, or ship Docker images on every release. The avoided spend adds up to real money every year. That is the difference between keeping the project free and needing to start charging.

## The stack

**GitHub** hosts the repositories, runs the Actions CI matrix, and serves both churchcrm.io and docs.churchcrm.io through GitHub Pages with free SSL and custom domains. Standard runners on public repos are free with no minute cap.

**Docker Hub** publishes the official churchcrm/crm images on every release. The Sponsored Open Source program removes pull rate limits that would otherwise break CI.

**CodeRabbit** gives ChurchCRM AI code reviews on public repositories. Its free open-source plan covers the review volume a project like this generates.

**PostHog** provides one million product analytics events free every month, no credit card required. The application's telemetry runs on it.

**Dependabot** opens the dependency update pull requests for npm and Composer on public repositories at no cost.

**Docker Buildx and QEMU** handle the multi-architecture image builds inside CI at no charge.

**Mailpit** runs local email testing in development and CI with no cost.

**Google Analytics** measures the churchcrm.io website for free, including the demo and install funnel, so the project can see whether its outreach is working.

**Metricool** schedules the project's social posts on its free plan, so one volunteer can keep every channel fed.

**Canva** is where the social cards and blog hero images are designed, from the template set built for the project.

**Discord** hosts the community for free: support questions, contributor discussion, and the conversations that turn users into volunteers.

**Softaculous** packages ChurchCRM for one-click installs on shared hosting and powers the live demo trials on churchcrm.io, so a church can try the software without installing anything.

## Why it matters

These companies and projects made it possible for a small, volunteer-run project to stay free. If you maintain an open-source project, the free tiers above are worth checking. If you use ChurchCRM, this is part of why it stays free.

Thank you to everyone on the list above.

## A thank you to POEditor

One name used to be on this list and is not anymore. POEditor carried ChurchCRM's translations for the last few years, across all 49 languages, free for an open-source project, and we are grateful for it. Translations now run inside the repo, extracted and applied by our own locale workflows, so POEditor is thanked here as part of our history rather than the current stack.
