---
title: "Close the Giving Year: Statements and Canada Receipts in ChurchCRM"
date: 2026-12-20
draft: false
description: "Close the giving year in ChurchCRM: run year-end giving statements for every donor, let members download their own from the Member Portal, and issue official donation receipts for Canada from the same page."
summary: "If the year's giving is recorded, the year-end run is mostly checking and printing: statements for every donor from one page, and official receipts for Canadian churches from the same place."
author: "ChurchCRM Team"
keywords: "ChurchCRM year-end giving statements, church donation statements, Canada official donation receipts, CRA receipts, church treasurer year end"
categories: ["Year-end giving & receipts"]
tags: ["Treasurer & finance team"]
format: ["How-to guide"]
featured_image: "/images/blogs/year-end-giving.png"
featured_image_alt: "Close the giving year cleanly: year-end statements for every donor, and official receipts for Canadian churches."
social_image: "/images/blogs/year-end-giving.png"
social_image_alt: "Close the giving year cleanly: year-end statements for every donor, and official receipts for Canadian churches."
---

January hands every church treasurer the same job: thank the people who gave, and get each of them a statement for their tax records. In a Canadian church there is a second job beside it, the official donation receipts. If the year's giving was recorded as it came in, neither job needs a spreadsheet marathon. In ChurchCRM both run from one page, and this guide walks through the whole close.

## Start with the records, not the printer

Statements can only cover what is recorded, so finish the data first. Enter the last gifts of December and complete the deposits before you print anything. Then review the period on **Finance → Financial Reports → Deposit Reports**, which lists the payments in a date range so you can spot a missing or doubled entry while it is still easy to fix.

One choice matters here: count gifts by the day they were given. The reports call this **Payment Date**. A cheque handed in on the last Sunday of the year belongs to that year, even when it reaches the bank in January, and counting by payment date is what puts it on the right statement.

![Deposit Reports, where payments for a period can be reviewed before statements are printed](https://cdn.churchcrm.io/screenshots/en/desktop/finance-deposit-reports.png)

## Set the letter up once

The words on the statement live in one place: **Finance → Admin → Statement Settings**. That page holds the opening and closing lines, the name of the person who signs, and the charity details printed on the letter, including the tax ID. It also holds the choice of who statements go to: one per household, one per person, or both, for households where spouses or adult children give separately and each needs their own letter.

If your church has a letterhead image, add it under **Reports → Admin → Report Settings** and it prints at the top of each letter; without one, the church name and address print instead. Set all of this once and it is still there next January.

## Run the statements

1. Open **Finance → Financial Reports** and choose **Giving Statements**, or use the **Year-End Giving** card on the Finance Dashboard and choose **Prepare Giving Statements**. Both open the same page.
2. The page opens on your previous statement year, which by default is the previous calendar year, because donors file taxes on the calendar year. Check the start and end dates, and set **Apply Report Dates To** to **Payment Date**.
3. Narrow the run only if you need to: by classification, family, or fund, or with a minimum total so small one-time gifts can be handled separately.
4. Choose **Preview** and check the three numbers it shows: how many families, how many payments, and the total. If it says **No Data Found**, widen the filters and preview again.
5. Choose **Download PDF** for the letters, or **Download CSV** if you want one row per payment for a spreadsheet. Tick **Remittance Slip** if you want a detachable slip addressed to the family below each letter.

![The Finance Dashboard, where the Year-End Giving card opens the same statements page](https://cdn.churchcrm.io/screenshots/en/desktop/dashboard-finance.png)

Need one family on its own, perhaps because a statement went astray? Open the family profile, choose **Finance** on the toolbar, and under **Giving Statements** choose **Print** or **Email** for the year.

## Let members fetch their own

Some of the January phone calls to the office never need to happen. In the Member Portal, **My Giving** shows members their own gifts for the year, and they can download their statement themselves; adults in a household can download the household statement too. The statement is rendered in your church's language. Point people there in the January newsletter and the office prints only for the households who still need paper.

## In Canada: official receipts from the same page

The Canada receipt work that arrived in ChurchCRM 7.9.0 keeps receipts the way the Canada Revenue Agency expects, and it runs from the same Giving Statements page: choose **Canadian Official Receipt** instead of the usual statement letter. The first Canadian churches have already issued their receipts this way, including a replacement when one was needed.

There is a short one-time setup, and it is worth doing before the January rush:

- **Charity details.** The **Charity on receipts** section of Statement Settings holds the charity's legal name, its registered address, its registration number, and the place receipts are issued. Receipts print those details, and if any are still blank the finance pages show a reminder to fill them in.
- **A safe place for the originals.** Set the **Receipt archive folder** under **Reports → Admin → Report Settings**, in private storage outside the ChurchCRM folder. ChurchCRM keeps the original PDF of every receipt there, exactly as issued, and originals are only ever downloaded through ChurchCRM.
- **A reconciled register.** ChurchCRM keeps a register of every receipt it issues. Before the first receipts for a year, open the register and either import each receipt your church issued before the register existed, or confirm there are none.

Then the run itself:

1. Choose **Preview Draft PDF** to see the receipts with a **DRAFT** heading, no receipt number, and no signature, so names and amounts can be checked first.
2. Choose **Issue Receipts**. Each family gets its receipt number and its original is stored. A number is never reused: if issuing stops part-way, that number stays in the register as cancelled, and the same gifts cannot be receipted twice while an active receipt covers them.
3. Made a mistake later? Open the receipt in the register and choose **Cancel**, with a reason, or **Replace**, which cancels the old receipt and issues a new one that says it replaces it. Both originals are kept, and the register shows the chain.

Receipts print in your church's language, English or French. The signature on them is the signature image from Report Settings, printed above the signer's name. The full detail, including how to export the register with its originals for backup, is in the [Finances guide](https://docs.churchcrm.io/user-guide/finances).

## Try the whole run first

The [live demo](https://churchcrm.io/demo.html) includes sample giving, so you can run a practice set of statements there and see the letters before touching real records. When you are ready to close your own year, ChurchCRM is free and open source: [install it](https://churchcrm.io/install.html?utm_source=blog&utm_campaign=year-end-giving) and the year-end run costs the treasurer an afternoon, not a per-member fee.
