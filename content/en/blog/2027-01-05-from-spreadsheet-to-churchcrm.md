---
title: "From Spreadsheet to ChurchCRM: A January Switch That Sticks"
date: 2027-01-05
draft: false
description: "January is when churches finally move the member list out of the spreadsheet. Here is the whole switch: save your list as CSV, let ChurchCRM's import wizard match the columns and group households, check the result, and start your first week with a directory, groups, and a mailing."
summary: "If your church list lives in a spreadsheet, January is a good month to move it. Save the list as a CSV file, run ChurchCRM's import wizard, check the result before it counts, and your people are ready for a directory, groups, and your first mailing."
author: "ChurchCRM Team"
keywords: "church spreadsheet, import members CSV, move to ChurchCRM, church directory software, church membership list"
categories: ["Moving to ChurchCRM"]
tags: ["Office admin & secretary", "New to ChurchCRM"]
format: ["How-to guide"]
featured_image: "/images/blogs/from-spreadsheet.png"
featured_image_alt: "From spreadsheet to ChurchCRM: the People dashboard, where your church list lives once it leaves the spreadsheet."
social_image: "/images/blogs/from-spreadsheet.png"
social_image_alt: "From spreadsheet to ChurchCRM: the People dashboard, where your church list lives once it leaves the spreadsheet."
---

Almost every church has the file. It is a spreadsheet called something like Church List FINAL, it lives on one person's laptop, and it holds the names, addresses, phone numbers, and birthdays of the whole congregation. January is when many churches decide the file has carried the church long enough: a new year, new officers, and one more round of corrections nobody else can make because nobody else has the latest copy.

The good news is that moving that list into ChurchCRM is a smaller job than it looks. You do not retype anything. You save the spreadsheet in the format ChurchCRM reads, run a guided import, and check the result. This post walks through the whole switch.

## Get the spreadsheet ready

ChurchCRM imports a CSV file, which is a plain spreadsheet file that any spreadsheet program can save. In Excel or Google Sheets, open your church list and choose Save As or Download, then pick CSV. Before you save, give the file a quick tidy:

- **One row per person**, with the column names in the first row: First Name, Last Name, Address, Email, and whatever else your list holds.
- **Only first and last name are required.** Every other column is welcome but optional, so a short list imports just as well as a long one.
- **Give each household a shared family number.** Add a column and put the same number on every row for people who live together. ChurchCRM uses that number to build family records, so spouses and children arrive as one household instead of separate strangers.
- **Say who is who.** A column for classification (Member, Guest, Regular Attender) and one for family role (Head of Household, Spouse, Child) carry the knowledge in your head into the new system, person by person.

That is the whole preparation. If a column name in your file is close to a ChurchCRM field, like cell for a mobile phone, the import will still recognise it.

## Run the import

Sign in as an administrator and open **Admin, Import Data, Import People**. The wizard first asks where your data lives now. Pick the spreadsheet option, and it keeps the steps simple from there.

Drag and drop your CSV file onto the upload step, or browse to it. Then comes the part that makes the switch stick: **Check the Column Matches**. ChurchCRM suggests a field for every column in your file, and shows sample values from your own rows beside each suggestion, so you can see that Email really is email and Birth Date really is birthdays. Fix anything that looks wrong, and leave columns you do not need unmapped. It also remembers your matches, so a second file from the same list starts with the work already done.

If someone in the file looks like a person already in ChurchCRM, the wizard stops and asks: update the existing record, or keep both? Nothing is merged quietly behind your back.

## Check it before it counts

When the import finishes, it reports how many people and families were added, updated, and skipped. From there, open **Check Import** for that batch. Anyone who did not come over is listed there with the reason, most often a missing first or last name, so you can fix the file and bring just those people in.

Then do the human check. Look up a few families you know well and confirm the address, the children, and the family roles are right. Every imported record carries a small note, Imported from CSV, so you can always tell which records arrived this way. Ten quiet minutes here is what turns a hopeful import into one the whole office trusts.

## The first week on the other side

The switch pays off quickly, because the list stops being a file and starts being a tool:

- **A directory you can trust.** Names, addresses, and phone numbers sit in one place, and the directory comes from the same records everyone sees, not from a copy someone exported last spring.
- **Groups for real church life.** Build the groups your church actually runs: classes, ministries, the choir, the welcome team. Add people from the list you just imported, and each group keeps its own roster from then on.
- **Your first mailing.** Send the January newsletter or the annual meeting notice to a group, using the email addresses that came in with the import, instead of maintaining a separate mail list by hand.

![The Groups dashboard: every group in one place, ready to open](https://cdn.churchcrm.io/screenshots/en/desktop/dashboard-groups.png)

None of this asks the office to learn a new way of working all at once. The list came over as it was. The habits grow from there, one group and one mailing at a time.

## Try the import before you touch your real list

The [live demo](https://churchcrm.io/demo.html) runs the same ChurchCRM your church would install, sample data included, so you can run the whole import there first and see exactly how your columns land. When you are ready for the real switch, the docs walk through every screen: [Data Import](https://docs.churchcrm.io/user-guide/data-import) covers the wizard step by step, and [Moving to ChurchCRM](https://docs.churchcrm.io/installation/moving-to-churchcrm) covers the move as a whole.
