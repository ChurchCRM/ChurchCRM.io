---
title: "Keeping Your Church's Leadership History in ChurchCRM"
date: 2027-01-19
draft: false
description: "Keep your church's leadership history in ChurchCRM with groups and roles: one group for each leadership body, the roster as your current leadership page, and a past leaders group so nobody's service is lost when a term ends."
summary: "Groups already hold your church's leadership story. Give each leadership body a group with its own roles, keep current leaders on the roster, and move people to a past leaders group when a term ends, so years of service stay on record."
author: "ChurchCRM Team"
keywords: "church leadership records, past pastors list, elder deacon trustee records, ChurchCRM groups, church leadership history"
categories: ["Member records & directory"]
tags: ["Office admin & secretary", "Pastor"]
format: ["How-to guide"]
featured_image: "/images/blogs/leadership-history.png"
featured_image_alt: "Keeping leadership history in ChurchCRM: the People dashboard, where groups hold your current leaders and the record of everyone who has served."
social_image: "/images/blogs/leadership-history.png"
social_image_alt: "Keeping leadership history in ChurchCRM: the People dashboard, where groups hold your current leaders and the record of everyone who has served."
---

Ask a church office a simple question: who were the elders five years ago? The answer usually lives in a minute book in a cupboard, a spreadsheet on one person's laptop, or the memory of whoever has been around longest. When that person moves away, the history goes with them.

It does not have to. ChurchCRM groups already hold most of this story, using nothing but the groups and roles built into the software today. This post walks through the pattern: one group for each leadership body, roles for the offices people hold, and a simple habit for the day a term ends, so service is recorded instead of erased.

## One group for each leadership body

Start with the bodies your church actually has. Many churches make one group per body: Elders, Deacons, Trustees. A smaller church may prefer a single group called Leadership that holds everyone. Either way works. What matters is that each group gets the roles that belong to it.

Two setup choices make the groups easy to find later:

- **Give them their own group type.** Group types are yours to edit. In the List Editor, add a type called Leadership alongside the ones that ship with ChurchCRM, such as Sunday School Class and Ministry, and file each leadership group under it. If you would rather not add a type, filing the groups under Ministry works too.
- **Give each group its own role list.** Roles belong to the group, so the Elders group can offer Elder and Board Chair, while the Trustees group offers Trustee. A typical list covers the offices your church uses: Pastor, Elder, Deacon, Trustee, Board Chair, and the rest of your own titles.

![Groups in ChurchCRM: each ministry and body keeps its own membership and roles](https://cdn.churchcrm.io/screenshots/en/desktop/groups-ministry-overview.png)

## The roster is your current leadership page

Add each current leader to their group with their role. That is the whole job. From then on, the group roster is your current leadership page: who serves, and in which office, in one place the whole office can open.

When someone asks for the list, for the annual report, the bulletin, or a meeting, group reports print the roster as it stands. No separate document to keep in step, because the roster and the report are the same record.

![The Groups dashboard: every group in one place, ready to open](https://cdn.churchcrm.io/screenshots/en/desktop/dashboard-groups.png)

## When a term ends, move the person, do not remove them

This is the habit that turns a roster into a history. When a term ends, the natural click is to remove the person from the group, and in that click their service disappears from view.

Instead, move them. Keep a companion group beside each leadership group: Past Elders next to Elders, or one shared group called Leadership: Past. When a term ends, take the person off the current roster and add them to the past group with the same role. Their years as an elder stay on record, under the title they held, and their person record still shows the groups they belong to.

The same idea covers bigger changes. If a body is dissolved or merged into another, mark its group inactive rather than deleting it. An inactive group keeps its roster and its history, and stays out of the way of day to day work.

## The honest gap

One thing this pattern cannot do yet: dates. Group membership has no start or end date today, so the record shows that someone served as an elder, but not that their term ran from one year to another. A dated term of office is not something the past group trick can fake, and we would rather say so plainly than pretend otherwise.

That gap is already designed. [RFC 0019: Leadership history and terms of office](https://github.com/ChurchCRM/CRM/blob/master/docs/decisions/0019-leadership-history.md) proposes recording leadership as offices held over time, with terms, so questions like "who served in 2019?" get a real answer. It grows out of churches asking for exactly this, and it is still being shaped. If your church runs on terms, elections, or staggered service, your experience would genuinely help. Tell us how leadership history works at your church in the [Community Feedback discussion](https://github.com/ChurchCRM/CRM/discussions/11659) for this proposal.

## Try it first

The [live demo](https://churchcrm.io/demo.html) runs the same ChurchCRM your church would install, groups included, so you can build an Elders group, add a role list, and try the move to a past leaders group before touching your real records. The full guide to groups is in the docs under [Groups](https://docs.churchcrm.io/user-guide/groups).
