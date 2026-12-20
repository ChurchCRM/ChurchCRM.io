---
title: "New Year, Clean Data: A Church Admin's January Cleanup"
date: 2026-12-29
draft: false
description: "A January cleanup routine for church records in ChurchCRM: merge duplicate people instead of deleting them, update the address for families who moved, set people who moved away inactive so their history survives, check group rosters against who actually serves, and fill the gaps that break everyday work."
summary: "January is the month church offices tidy their records. Five plain passes through ChurchCRM, merging duplicates, refreshing addresses, retiring the records of people who moved away without deleting their history, checking rosters, and filling gaps, get your data ready for the year ahead."
author: "ChurchCRM Team"
keywords: "church records cleanup, merge duplicate people, church database tidy up, ChurchCRM people families, church admin January tasks"
categories: ["Member records & directory"]
tags: ["Office admin & secretary"]
format: ["How-to guide"]
featured_image: "/images/blogs/january-cleanup.png"
featured_image_alt: "The People dashboard in ChurchCRM, the starting point for a January cleanup of your church records."
social_image: "/images/blogs/january-cleanup.png"
social_image_alt: "The People dashboard in ChurchCRM, the starting point for a January cleanup of your church records."
---

A new year in a church office starts with good intentions and last year's records. Somewhere in those records are a person entered twice, a family still listed at the address they left in the autumn, and a serving roster naming people who stepped down months ago. None of it is a crisis. All of it quietly makes everyday work harder, from mailings that go to the wrong house to volunteer lists that name the wrong people.

January is the natural month to put it right, and none of it takes special skill. Work through your records in five plain passes: duplicates, addresses, people who have moved away, rosters, and gaps. Each pass uses tools already in ChurchCRM, and together they fit in an afternoon.

## Pass one: merge the duplicate people

Duplicates creep in quietly. A visitor self-registers and a record already exists. An import brings in a name the office had already typed. Someone starts a fresh record at the welcome desk instead of searching for the old one. The person ends up in the system twice, with their history split between the two records.

A good place to start is **People Reports → Duplicate Emails**, which lists the email addresses that more than one person record shares. Treat the list with care: a shared address is often just a household sharing one inbox, which is normal, and that page offers **Fix shared emails** for those cases instead of a merge.

When two records really are the same person, merge them instead of deleting one. Open the record you want to keep, choose **Merge a Duplicate** from its **Actions** menu (administrators only), and search for the other record. ChurchCRM shows the two side by side. Where the records disagree, pick the value that is right; where the kept record has a gap, it takes the duplicate's value. Confirm the merge, and everything attached to the duplicate moves across: notes, attendance, group memberships, volunteer assignments and email history. The kept record's timeline notes the merge, so there is a record of what happened. Giving stays where it belongs, with the family.

If it is a whole household that was recorded twice, the same idea exists for families: **Admin → People → Merge Duplicate Families** combines two family records the same way.

![The people directory in ChurchCRM, where every record can be opened, checked and tidied](https://cdn.churchcrm.io/screenshots/en/desktop/people-directory-list.png)

## Pass two: update the families who moved

People move house all year and tell the church office eventually, if at all. A Christmas card comes back marked with a new address, or a family mentions the move in passing. January is the time to catch up.

The good news is that you only fix each move once. A family's address and home phone live on the family record, and every member uses them, so open the family and update the street, city, state, ZIP and country in one place. If mail goes somewhere else, a post office box for example, the family record has room for a second address for mail.

You can also let families do some of this themselves. **Verify People**, on the People Dashboard, emails each family a link to review the details the church holds for them in the Member Portal. They can confirm the record is right or update it, and the family's page shows when they last checked. It will not reach everyone, but every family that answers is one less record to chase by phone.

![A family record in ChurchCRM: one shared address and contact details for the whole household](https://cdn.churchcrm.io/screenshots/en/desktop/people-family-overview.png)

## Pass three: set people who moved away inactive, do not delete them

Some records belong to people who have left the area for good. The instinct is to delete them and be tidy. Resist it. Their history with your church is real: years of attendance, giving and service that your records should keep.

ChurchCRM has the right tool for this: open the person's record and choose **Set Inactive** from the **Actions** menu. Nothing is deleted. Their family link, notes, giving history and group records all stay in place. They simply stop showing as active people (the Person Listing shows active people by default) and they can no longer sign in. If they move back, **Set Active** on the same menu restores them in one click. If the person was the last active member of their family, the family becomes inactive too, and ChurchCRM tells you when it does.

Deletion exists, but it is deliberately hard to use on anyone with history: ChurchCRM refuses to delete a person whose attendance, giving or notes would be lost, and points you to inactive instead. That refusal is the software agreeing with this pass.

![An inactive person record in ChurchCRM: the history stays, clearly marked inactive](https://cdn.churchcrm.io/screenshots/en/desktop/person-inactive-profile.png)

## Pass four: check the rosters against who actually serves

Group rosters drift the same way records do. People step down from teams, new volunteers start, roles change hands, and the group in ChurchCRM still shows last year's team.

Open each group and read its member list as a question: is this who actually serves now? Take off the people who have stopped, add the ones who have started, and check the roles are the ones people hold today. It is a short job per group, and it pays off all year, because rosters feed the everyday tools: mailing lists built from groups, volunteer schedules, and check-in. A roster that matches reality means the right people get the email, the reminder and the Sunday morning nudge.

![The Groups dashboard in ChurchCRM: every group in one place, ready to open and check](https://cdn.churchcrm.io/screenshots/en/desktop/dashboard-groups.png)

## Pass five: fill the gaps

The last pass is the small stuff that breaks ordinary jobs the rest of the year: the statement that cannot be emailed because there is no address on file, the phone list with no number for the person you need to call.

Start with **Email needs attention**, which sits on the People Dashboard for staff with Edit Records. It lists the people whose email address will cause trouble: missing entirely, shared with someone else, or not yet confirmed. Each row says what is wrong and takes you straight to the person.

Then work through **People → Person Listing** with an eye for blanks. Missing phone numbers, missing birth dates (a birth date needs the month and the day, not just the year), a person with no family of their own. Open the record, choose **Edit**, and fill in what you know. What you do not know, leave blank honestly; a blank you can see is better than a guess you cannot.

## Try it first

The [live demo](https://churchcrm.io/demo.html) runs the same ChurchCRM your church would install, so you can try a merge, set a test record inactive, and see the verification email before touching your real records. The details live in the docs under [People](https://docs.churchcrm.io/user-guide/persons), [Families](https://docs.churchcrm.io/user-guide/families) and [Groups](https://docs.churchcrm.io/user-guide/groups).

An afternoon of this in January is not glamorous work. It is the work that makes every other job in the office easier for the rest of the year.
