---
title: "Record a Confessor and Last Confession Date in ChurchCRM"
date: 2026-11-29
lastmod: 2026-12-18
draft: false
description: "Set up two person custom fields for a confessor and last confession date, then control who can see them."
summary: "Use ChurchCRM’s person custom fields to record a confessor and last confession date and limit who can see them."
author: "ChurchCRM Team"
keywords: "ChurchCRM person custom fields, confessor, last confession date, field permissions"
categories: ["Member records & directory"]
tags: ["Pastor", "Office admin & secretary"]
format: ["How-to guide"]
featured_image: "/images/blogs/confessor-custom-fields.png"
featured_image_alt: "Record a Confessor: keep the confessor and last confession date on each person record, visible only to those with permission."
social_image: "/images/blogs/confessor-custom-fields.png"
social_image_alt: "Record a Confessor: keep the confessor and last confession date on each person record, visible only to those with permission."
---

If your church records who heard a confession and when it took place, you can keep both details on the person’s ChurchCRM record. Use one custom field to link to the confessor and a second to store the most recent date.

## Create the two fields

Make sure each confessor has a person record and belongs to a ChurchCRM group you can use for the picker, such as a **Clergy** group. Keep past confessors in that group: removing someone from it clears them from the **Confessor** field on every record that names them.

Before recording real values, update to ChurchCRM 7.8.3 or later. Older releases can show restricted custom fields in search, the printed directory, and the verification email PDF, and can erase hidden values when someone else saves the record.

1. Sign in as an administrator and open **People → Admin → Person Custom Fields**.
2. Choose **Person from Group** as the type and enter **Confessor** as the name. Set **Security Option** to **bNotes** and select **Add New Field**.
   ![New Confessor field with Person from Group selected and bNotes as the Security Option](https://cdn.churchcrm.io/screenshots/en/desktop/person-confessor-field-create.png)

3. In the new **Confessor** row, choose your clergy group under **Special option**, then select **Save Changes**.
4. Add another field with type **Date**, name it **Last Confession Date**, and select **bNotes** under **Security Option** before choosing **Add New Field**.

   ![New Last Confession Date field with Date selected and bNotes as the Security Option](https://cdn.churchcrm.io/screenshots/en/desktop/person-confession-date-field-create.png)

## Check who can see them

Set **bNotes** on both fields if your church reserves the **Notes** permission for the clergy who need access. Any account with that permission can see the fields, and administrators can see them as well. The clergy group controls which names appear in the confessor picker. The **Security Option** on each field controls who can see it.

![Both custom fields configured with bNotes, and Clergy selected as the Confessor special option](https://cdn.churchcrm.io/screenshots/en/desktop/person-confession-fields-configured.png)

Review who already has **Notes** before entering real values. If other roles need **Notes** for their work, that option gives them access to these fields too. After entering sample values on a test record, open it with a clergy account that has **Notes** and with a non-admin account that lacks it. Confirm that the fields appear for the first account and are hidden for the second. See the [ChurchCRM permissions guide](https://docs.churchcrm.io/administration/security) for more about account permissions.

## Record or update a confession

Open the person’s profile and select **Edit**. In **Custom Fields**, choose the confessor, enter the last confession date, and select **Save**. The values stay on that person’s record. A clergy account needs permission to edit person records to make changes.

![Person editor showing the Confessor picker and Last Confession Date field with sample values](https://cdn.churchcrm.io/screenshots/en/desktop/person-confession-fields-in-editor.png)

The same pattern works for other pastoral notes, such as recording a pastoral contact and the date of a follow-up visit. See the [custom fields guide](https://docs.churchcrm.io/user-guide/custom-fields) for more field types, or explore [other ChurchCRM workflows](/workflows/).
