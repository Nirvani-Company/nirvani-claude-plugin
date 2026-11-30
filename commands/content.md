---
description: Draft a social post and a blog post in Nirvani from a brief, save both as drafts, and tell you where to review them. Never publishes and never schedules.
argument-hint: <topic or brief>
---

# Content

Brief: $ARGUMENTS

If no topic was given, ask for one and stop.

This command saves drafts only. It never publishes and never schedules. Publishing is done in the workspace after review.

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

Each create is a single attempt. If Nirvani answers that it did not confirm one, check `nirvani_social_posts_list` or `nirvani_blog_posts_list` before trying again, so a second copy is not made. No tool here removes a post once it is created.

## Tell the user where to review

Report both draft ids, and say where they are: the social post is in the workspace's social planner as a draft, with no accounts picked yet; the blog post is in the blog site's posts as a draft. Publishing is done in the workspace after review.

## Rules

- Never publish and never schedule from this command, even if asked mid-way. Say that this command stops at drafts and that publishing is done in the workspace after review.
- Do not upload media from this command.
- Never invent facts presented as the business's own. Drafts stay labelled DRAFT until the user publishes them in the workspace.
- When a tool answers that the workspace has not granted access to an area yet (marketing is such an area), say so plainly, show the drafts in the chat instead, and carry on with the rest.
