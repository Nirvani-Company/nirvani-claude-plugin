---
name: nirvani-marketing
description: Use when the user drafts or reviews marketing content in their Nirvani workspace. Covers social posts and connected social accounts, blog posts and blog sites, the media library, trigger links, funnels and websites, surveys and forms with their submissions, email campaigns from draft to check, schedule, pause, cancel and test send, and the social and campaign statistics. Posts are saved as drafts unless the user asks to publish or schedule in so many words. Load nirvani-workspace first for the shared safety rules.
---

# Marketing in Nirvani: content and lead capture

The shared rules are in the nirvani-workspace skill. This skill adds what is specific to content and lead capture. The rule that matters most here: **a published post is public, and no tool takes it off the blog or the social network again.**

## Tools in this area

| Job | Read | Write |
| --- | --- | --- |
| Social | `nirvani_social_accounts_list`, `nirvani_social_posts_list`, `nirvani_social_stats` | `nirvani_social_post_create` (destructive), `nirvani_social_post_update` (destructive), `nirvani_social_post_delete` (destructive, admin only) |
| Blog | `nirvani_blog_sites_list`, `nirvani_blog_posts_list` | `nirvani_blog_post_create` (destructive), `nirvani_blog_post_schedule` (destructive), `nirvani_blog_post_update` (destructive), `nirvani_blog_post_unschedule` (destructive) |
| Media | `nirvani_media_list` | `nirvani_media_upload` |
| Trigger links | `nirvani_trigger_links_list` | `nirvani_trigger_link_create`, `nirvani_trigger_link_update` (destructive, admin only), `nirvani_trigger_link_delete` (destructive, admin only) |
| Funnels and websites | `nirvani_funnels_list`, `nirvani_funnel_pages_list` | none |
| Forms | `nirvani_forms_list`, `nirvani_form_submissions_list` | none |
| Surveys | `nirvani_surveys_list`, `nirvani_survey_submissions_list` | none |
| Email campaigns | `nirvani_email_campaigns_list`, `nirvani_email_campaign_get`, `nirvani_email_campaign_preview`, `nirvani_email_campaign_check`, `nirvani_email_campaign_stats` | `nirvani_email_campaign_create`, `nirvani_email_campaign_update` (destructive), `nirvani_email_campaign_duplicate`, `nirvani_email_campaign_archive`, `nirvani_email_campaign_unarchive` (admin only), `nirvani_email_campaign_delete` (destructive, admin only), `nirvani_email_campaign_schedule` (destructive, admin only), `nirvani_email_campaign_pause` (destructive, admin only), `nirvani_email_campaign_cancel` (destructive, admin only), `nirvani_email_campaign_test_send` (destructive, admin only) |
| Email templates | `nirvani_email_templates_list` | `nirvani_email_template_create`, `nirvani_email_template_update` (destructive, admin only), `nirvani_email_template_delete` (destructive, admin only); see nirvani-inbox |
| Where leads come from | `nirvani_lead_source_report` | none |

## Id lookup chain

1. Social account ids: `nirvani_social_accounts_list`. It also says when a connection has expired; an expired account must be connected again in the workspace before a post can go out on it.
2. Blog site id: `nirvani_blog_sites_list`. A blog site is made in the workspace; no tool creates one.
3. Funnel or website id: `nirvani_funnels_list`, then `nirvani_funnel_pages_list` for its pages.
4. Form id: `nirvani_forms_list`. Survey id: `nirvani_surveys_list`. Submissions carry the submitter's contact id.
5. Media folder id: `nirvani_media_list` with type "folder".
6. The workspace's own links and merge fields: `nirvani_custom_values_list`.
7. Email campaign id: `nirvani_email_campaigns_list`. Tag ids for an audience: `nirvani_tags_list`. The address for a test send: `nirvani_users_list`.

## Drafts first

- `nirvani_social_post_create` with text only saves a draft. A draft is saved without accounts; they are picked when it is published in the workspace.
- `nirvani_blog_post_create` with blogId, title and html saves a draft.
- Show the full text labelled DRAFT and ask the user to confirm before saving. Saving is a single attempt: after an unconfirmed answer, check `nirvani_social_posts_list` or `nirvani_blog_posts_list` before trying again.

## Publishing or scheduling

Only when the user asks for it in so many words, for that post.

1. Read the full text back, with the accounts it goes out on and the time.
2. Say that a published post is public at once and cannot be recalled with these tools.
3. Get a clear yes, then call the create tool with publishNow, or for a social post with scheduleAt (at least 5 minutes and at most a year ahead, with an offset). Scheduling and publishing a social post need accountIds.

One post per confirmation. Never publish a set of posts on one yes.

### Scheduling a blog post

`nirvani_blog_post_create` cannot schedule. A blog post that should go public later is made with `nirvani_blog_post_schedule`, its own destructive tool, only when the user asks for the post to be scheduled in so many words.

1. It makes a new post that goes public on its own at publishAt. It does not change a draft that was already saved, so a post is either saved as a draft or scheduled, not both. If a draft exists, say that scheduling makes a second post and that the draft is then removed in the workspace.
2. publishAt is an ISO 8601 date and time with the workspace offset, at least 5 minutes and at most 365 days ahead. `nirvani_whoami` reports the workspace timezone.
3. Read back the blog site, the title, and the date and time with the timezone. Say that from that time on the post is public and that no tool here moves the time; until then `nirvani_blog_post_unschedule` can take it back to a draft. Get a clear yes, then call it once with blogId, title, html, description and publishAt.
4. It is a single attempt. If Nirvani did not confirm it, or stored the post as something other than scheduled, check `nirvani_blog_posts_list` and do not create the post again. When the answer says the scheduled status was not confirmed, the post may be waiting, a draft, or public already: tell the user to look at it in the workspace's blog, and do not say it is not public yet.

## Changing a post that exists

- **A social post.** `nirvani_social_post_update` changes the text of a draft or scheduled post, or moves the time a scheduled post goes out. Its accounts, media and status stay: a draft stays a draft, and a scheduled post still goes out. A post that already went out is refused. Read the new text or time back and confirm.
- **Deleting a social post** is for a workspace admin only. `nirvani_social_post_delete` is destructive and permanent. A scheduled post then does not go out. A post that already went out may stay on the social network itself, which these tools do not reach. Name the exact post and confirm.
- **A blog post.** `nirvani_blog_post_update` changes the title, body, short description or cover image. The post keeps its status, its address ending and its publish time, and the previous text is not kept anywhere. For a published post the change is live on the public blog at once: say so before the yes.
- **Taking a scheduled blog post back.** `nirvani_blog_post_unschedule` returns a scheduled post to a draft, so it does not go public at its time. Only a post that is scheduled and not public yet can be taken back; a published post is refused. Confirm the post first.
- **A trigger link.** Changing or deleting one is for a workspace admin only. After `nirvani_trigger_link_update`, messages already sent lead to the new address. After `nirvani_trigger_link_delete`, messages already sent that carry it stop leading anywhere and automations that start on its click stop starting. Confirm the link and the new address, or the delete.

## Email campaigns

An email campaign is one email to many contacts. A draft is safe to work on. A scheduled campaign reaches real people at its time and cannot be recalled. There is no send now.

**Drafts, for any member with write access.**

- `nirvani_email_campaign_create` stores a draft with an HTML or plain text body. It takes no time and no audience, so it cannot schedule or send. Show the name, subject, preview text, sender and body labelled DRAFT and confirm before saving. The user writes or approves the wording.
- `nirvani_email_campaign_update` changes a draft only, and what it held before is overwritten. Read it with `nirvani_email_campaign_get` and show each change first.
- `nirvani_email_campaign_duplicate` copies a campaign into a new draft under a new name. The copy is not scheduled or sent.
- `nirvani_email_campaign_archive` files a campaign away and keeps it. A campaign that is scheduled, sending or paused is refused: archiving does not stop a send.

**Before a send, for anyone.** `nirvani_email_campaign_check` runs the workspace's own check: a missing subject or sender, a missing unsubscribe link, merge fields that cannot be read or filled. `nirvani_email_campaign_preview` shows the subject, the preview text and the rendered body as stored to go out, with merge fields still in place. Both only read.

**Scheduling, for a workspace admin only.** `nirvani_email_campaign_schedule` is destructive.

1. Check the role with `nirvani_whoami`. If the user is not an admin, stop and say an admin schedules it.
2. Run `nirvani_email_campaign_check` and `nirvani_email_campaign_preview`. If the check finds something, stop and fix the draft first.
3. Agree the audience and the time. The audience is one of: contacts by id (up to 25), tags by id, an engagement segment, or everyone in the workspace. The time is a full timestamp with an offset, to the minute, at least 15 minutes and at most 365 days ahead.
4. Call the schedule tool without confirmations. It schedules nothing and returns three things: the campaign's stored name, the number of recipients it counted, and a short code for the content.
5. Show the admin the campaign name, subject, sender, the audience, that number of recipients and the time in the workspace's timezone. Say that at that time real people receive it and it cannot be recalled.
6. On a clear yes to that one campaign, call again with confirmCampaignName, confirmRecipients and confirmContent exactly as returned. Never fill one in from memory or work one out. If the draft changed in between, the call is refused and returns new values: show them and ask again.
7. The call is made once. The answer says what the status reads back as. If Nirvani did not confirm it, read `nirvani_email_campaign_get` before anything else and do not schedule again.

An audience that is empty or cannot be counted is refused, and so is an archived campaign. Writing only to people the business may email, and telling them how to opt out, stay the business's responsibility.

**Stopping one, for a workspace admin only.** `nirvani_email_campaign_pause` stops a campaign that is scheduled or sending. `nirvani_email_campaign_cancel` ends one that is scheduled, sending or paused. Both are destructive, and emails already sent are not recalled. No tool resumes a paused campaign: to send the rest, copy it with `nirvani_email_campaign_duplicate` and schedule the copy, and say that people who already got it may get it again unless the audience is narrowed.

**A test send, for a workspace admin only.** `nirvani_email_campaign_test_send` sends one real email that cannot be recalled. The address has to belong to a user of this workspace's own team, as `nirvani_users_list` shows it. Confirm the campaign and the address.

**Unarchive and delete, for a workspace admin only.** `nirvani_email_campaign_unarchive` brings a campaign back in whatever status it had under the archive; when the answer says it came back scheduled, sending or paused, tell the admin it is live. `nirvani_email_campaign_delete` removes a draft or an archived campaign for good and refuses any other status. Name the exact campaign and confirm.

## Statistics

- `nirvani_social_stats` shows how the connected social accounts did over whole days ending yesterday (default 7, at most 90): posts, reach, engagement and followers. The figures are the workspace's own, per account where it gives them.
- `nirvani_email_campaign_stats` shows how one email campaign did: sent, delivered, opened, clicked, bounced and unsubscribed. A campaign that has not been sent has none. Campaign ids come from `nirvani_email_campaigns_list`.
- Quote both as the workspace reports them. Do not work out rates the answer does not give, and do not claim a cause.

## Gotchas

- **One text for every account.** A social post is shared by every account named, so its text must fit the account with the tightest limit. Some accounts need a picture or a video.
- **Blog content is HTML.** Scripts, embedded frames and inline handlers are refused. The address ending must not repeat another post's; it is made from the title when left out.
- **Media.** `nirvani_media_upload` takes a public https link, or the file's own bytes up to 2.5 MB. A linked file stays where it is, so it breaks if the link dies. No tool removes a media file.
- **Trigger links** can start an automation when clicked. A name already in use is refused. Confirm the name and the address first. Changing or deleting one later is for a workspace admin only.
- **Submissions are personal data.** Show form and survey answers to the person asking and keep them nowhere else. Survey submissions cover a recent window by default; pass a start date to go further back.
- **One campaign per yes.** Never schedule, pause, cancel, test or delete more than one campaign on one confirmation. `nirvani_message_send` is for one conversation at a time, not for marketing to many contacts.
- **Facts.** Never invent prices, results, quotes or dates for a post. Use what the user gave and the workspace's own links.
- **Areas.** Marketing and forms need the workspace to allow them on its connection. When a tool says the area is not granted, say so, show the draft in the chat, and carry on.

## Worked examples

**"Draft a post about our new Saturday hours."**
1. `nirvani_social_accounts_list` to see what is connected.
2. Write the post, show it labelled DRAFT.
3. After the user confirms: `nirvani_social_post_create` with the text only. Report the draft id and say it is in the social planner as a draft with no accounts picked.

**"Who filled in the consultation form this week?"**
1. `nirvani_forms_list` for the form id.
2. `nirvani_form_submissions_list` with the formId and the week's start and end dates.
3. Show name, date and the key answers. Offer the new lead command for anyone who is not yet a deal.

**"Publish the Saturday hours post on our two accounts now."**
1. `nirvani_social_accounts_list` for the two account ids; check neither has expired.
2. Read the text back in full and say: "Publish this now on these two accounts? It is public at once and cannot be recalled from here."
3. After a clear yes: `nirvani_social_post_create` with text, accountIds and publishNow true.

For a brief turned into a social draft and a blog draft in one go, use the content command. It schedules the blog post only when asked, by the steps above.
