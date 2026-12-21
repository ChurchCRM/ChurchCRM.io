---
title: "How to Track Background Checks in ChurchCRM"
date: 2026-12-18
draft: false
description: "Track background checks in ChurchCRM with two date custom fields: when each check was completed and when it expires, plus a monthly routine that finds renewals before they lapse."
summary: "Give every background check a completion date and an expiry date on the person record, keep the checked team in a group, and run one monthly export so renewals never catch your church by surprise."
author: "ChurchCRM Team"
keywords: "ChurchCRM background checks, volunteer background check tracking, church safeguarding records, DBS tracking, person custom fields"
categories: ["Keeping data safe"]
tags: ["Volunteer coordinator", "Sunday school & kids ministry"]
format: ["How-to guide"]
featured_image: "/images/blogs/background-checks.png"
featured_image_alt: "Track background checks in ChurchCRM: two date fields on each person record show whose check is current and whose is coming due."
social_image: "/images/blogs/background-checks.png"
social_image_alt: "Track background checks in ChurchCRM: two date fields on each person record show whose check is current and whose is coming due."
---

Anyone who leads children's or youth ministry knows the quiet worry behind the rota: whose background check is current, and whose runs out next month? In the UK that is the DBS check; other countries have their own equivalents. Most churches track the answers in a spreadsheet that one person understands and nobody else dares to touch.

ChurchCRM can hold those dates on the person's record instead, with two custom fields and a monthly routine that takes a few minutes. Here is the whole setup.

## Why dates, and not a label

It is tempting to mark checked volunteers with a property and type the date into its prompt. Resist that. A property prompt stores its answer as text, and text cannot be sorted or ranged, so "show me the checks that expire soon" stays a manual scan. A custom field with the **Date** type stores a real date, and real dates sort. The expiry date is the whole point of this exercise, so it has to be a date. The docs walk through the full comparison in [Properties vs. Custom Fields](https://docs.churchcrm.io/user-guide/properties-vs-custom-fields).

## Set up the two fields

1. Sign in as an administrator and open **People → Admin → Person Custom Fields**.
2. Choose **Date** as the type and enter **Background Check Date** as the name, then select **Add New Field**. This is the day the check was completed.
3. Add a second field the same way: type **Date**, name **Background Check Expiry**. This is the day the check lapses. For a DBS check that is typically three years after the check date; use the period your own check and safeguarding policy set.

![Adding a field with type Date in the Custom Person Fields editor](https://cdn.churchcrm.io/screenshots/en/desktop/person-confession-date-field-create.png)

## Decide who can see them

Background check dates are safeguarding information, so choose a **Security Option** on both fields that limits them to the staff who handle checks, and review who already holds that permission before you enter real values. Administrators can always see custom fields.

Before recording real values, update to ChurchCRM 7.8.3 or later. Older releases can show restricted custom fields in places they do not belong, including search and the printed directory. On a current release, a restricted field stays visible only to the people it is meant for.

## Record each check

Open the person's record and select **Edit**. In **Custom Fields**, enter the completion date in **Background Check Date** and the lapse date in **Background Check Expiry**, then **Save**. The dates live on the record from then on, next to everything else your church keeps about that person.

![Custom fields on the person editor, where the two dates are entered](https://cdn.churchcrm.io/screenshots/en/desktop/person-confession-fields-in-editor.png)

Keep everyone who needs a check in a group as well, one for the children's team, one for youth, or whatever matches your ministries. The group is your roster: the people in it are the people whose dates you keep current.

## Find renewals before they lapse

Once a month, open **People → Person Listing** and filter it to your checked group. The listing's CSV download and its print and PDF output include the custom fields you can see, so export the list with **Background Check Expiry** among the columns and sort by that column. The checks coming due sit at the top, with time to renew them. That monthly export is the routine; put it on the same calendar as the rotas it protects.

![The Person Listing, where filters and exports turn the recorded dates into a renewal list](https://cdn.churchcrm.io/screenshots/en/desktop/people-directory-list.png)

## The honest limits

Two things ChurchCRM does not do for you yet. It will not email anyone when a check is about to lapse, and there is no saved "expiring checks" report. The monthly export above is the reporting path, and it works because the dates are real dates in a list you can sort.

One more reason to use these exact field names: a background check plugin is on its way, and it creates fields with these same names when it is switched on. It adopts fields that already carry the names rather than making duplicates, so a church that sets this up by hand today keeps every date it entered and gains the plugin's reporting on top. This recipe is the on-ramp, not a workaround you will have to undo.

## Try it first

The [live demo](https://churchcrm.io/demo.html) runs the same ChurchCRM your church would install, custom fields included, so you can set the two fields up there and see the routine before touching real records. For the full field type reference, see the [custom fields guide](https://docs.churchcrm.io/user-guide/custom-fields).
