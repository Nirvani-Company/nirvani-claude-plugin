---
description: Draft a social post and a blog post in Nirvani from a brief, save both as drafts, and tell you where to review them. It does not publish, and it schedules the blog post only when you ask for that and confirm the exact time.
argument-hint: <topic or brief>
---

# Content

Brief: $ARGUMENTS

If no topic was given, ask for one and stop.

This command saves drafts. It never publishes, and it schedules nothing on its own. Publishing is done in the workspace after review. The one exception is the blog post, which is scheduled only when the user asks for that in so many words and confirms the exact time, by the section on scheduling below.

Load the nirvani-marketing skill for the content tools and their pitfalls.

## Steps

1. Read the brief. If it lacks the audience, the offer or the action you want readers to take, ask one short question for what is missing. Use only facts the user gave; do not make up prices, results, dates or quotes.
2. Look up where the content will live:
   - `nirvani_blog_sites_list` for the blog site id. With several sites, ask which. With none, say a blog site is made in the workspace and draft the social post only.
   - `nirvani_blog_posts_list` for that site, to avoid repeating a recent title.
   - `nirvani_social_accounts_list` to see which social accounts are connected and whether any connection has expired. A draft is saved without accounts; they are picked when it is published in the workspace.
   - `nirvani_custom_values_list` for the workspace's own links, such as the booking link, instead of inventing one.
3. Write both pieces and show them in full, each labelled DRAFT:
   - Social post: short, one idea, one action. Plain text, within the 3000 character limit, and short enough for the account with the tightest limit. The draft from this command is text only; pictures and video are added in the workspace.
   - Blog post: title, a summary of up to 500 characters, and the body as simple HTML (headings, paragraphs, lists, links). No scripts, embedded frames or inline handlers; the tool refuses them.

## Save as drafts

Ask the user to confirm saving both as drafts, or to edit first. Both create tools are marked destructive because they can also publish; called as below, they save a draft and nothing goes public.

1. Once the user has confirmed, call `nirvani_social_post_create` with text and nothing else. It is marked destructive, so keep to the draft form: do not pass publishNow, do not pass scheduleAt, and do not pass accountIds or media.
2. Once the user has confirmed, call `nirvani_blog_post_create` with blogId, title, html and description. It is marked destructive, so keep to the draft form: do not pass publishNow.

Each create is a single attempt. If Nirvani answers that it did not confirm one, check `nirvani_social_posts_list` or `nirvani_blog_posts_list` before trying again, so a second copy is not made. This command removes no post. No tool removes a blog post, and deleting a social post is a separate step for a workspace admin.

## Tell the user where to review

Report both draft ids, and say where they are: the social post is in the workspace's social planner as a draft, with no accounts picked yet; the blog post is in the blog site's posts as a draft. Publishing is done in the workspace after review.

## Scheduling the blog post, only when asked

Do not offer this as the default, and do not do it unless the user asks, in so many words, for the blog post to be scheduled.

1. Say what it does before anything is saved: `nirvani_blog_post_schedule` makes a new post that goes public on its own at the set time, and it does not change a draft that was already saved. So the blog post is either saved as a draft or scheduled, not both. If a draft of it was already saved, say that scheduling makes a second post and that the draft is then removed in the workspace, and ask the user to confirm that they want that.
2. Ask for the date and the time, and work out the offset from the workspace timezone, which `nirvani_whoami` reports. The time is at least 5 minutes and at most 365 days ahead.
3. Read back the blog site, the title, and the date and time with the timezone. Say that from that time on the post is public, and that no tool here moves the time. Until then the post can be taken back to a draft with `nirvani_blog_post_unschedule`, which is destructive and runs only after the user asks for it and you ask the user to confirm that one post. Ask the user to confirm the schedule.
4. Only after the user has confirmed, call `nirvani_blog_post_schedule` once with blogId, title, html, description and publishAt. It is destructive: the post goes public at that time.
5. A schedule is a single attempt. If Nirvani answers that it did not confirm it, or that it stored the post as something other than scheduled, check `nirvani_blog_posts_list` before doing anything else, and do not create the post again.

The social post is never scheduled here. It stays a draft.

## Rules

- Never publish from this command, even if asked mid-way, and never schedule a social post. Say that publishing is done in the workspace after review.
- Schedule the blog post only by the section above: asked for by the user, read back with its time, and confirmed. A yes to saving drafts is not a yes to scheduling.
- Do not upload media from this command.
- Never invent facts presented as the business's own. Drafts stay labelled DRAFT until the user publishes them in the workspace.
- When a tool answers that the workspace has not granted access to an area yet (marketing is such an area), say so plainly, show the drafts in the chat instead, and carry on with the rest.
