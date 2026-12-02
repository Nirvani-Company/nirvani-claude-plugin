---
description: Make your Nirvani workspace yours, one area at a time. Tags, custom fields and custom values, pipelines and stages, calendars with their groups, rooms and equipment, appointment reminders, email templates, invoice templates, products with prices and collections, and trigger links. Each area is read first, then changed only on your yes to each item. Many of the changes are for a workspace admin.
argument-hint: "[area to customize]"
---

# Make it yours

Walk the owner through making the Nirvani workspace theirs, one area at a time. Arguments, if any: $ARGUMENTS

The arguments may name one area to customize, such as tags, fields, pipeline, calendars, reminders, templates or products; with one given, do step 1 and then only the step for that area. With none, walk every area in the order below.

Say this before the first read: nothing changes until the user says yes to that one change. This walk sends no message, charges no card, takes no payment, refunds nothing, cancels no subscription and touches no user or password.

## How every area runs

1. Read what exists with the list tool named for the area. A read changes nothing.
2. Show a short summary: how many there are and their names. Leave the detail out until the user asks for it.
3. Ask what the user wants to add, rename or remove in this area. Nothing is a fine answer: go on to the next area.
4. Show the exact plan as a numbered list. Each item names the thing, the change and the value it gets.
5. Run each item only on the user's yes to that item, one call per item. Then say what changed, with its id, and go on to the next item.

## Step 1: who is connected

`nirvani_whoami` for the workspace name, the user's role and whether this connection can write. Say the workspace name back first, so the user knows which workspace this is.

Many of the changes below are for a workspace admin only, and each one says so. A user who is not a workspace admin still gets every read and every summary, and the changes marked as open to any member with write access. For each of the others, write a plain note of what a workspace admin has to do: the thing, the change and the value. Then go on to the next area. If a tool answers that only a workspace admin can do this, say so and do not look for another route to the same change.

## Step 2: tags

Read with `nirvani_tags_list`.

- Add: `nirvani_tag_create` once the user has confirmed the name. Any member with write access can add one. A tag that already exists is returned as it is.
- Rename: `nirvani_tag_update`, for a workspace admin only, once the admin has confirmed the old name and the new one. It is destructive: the old name is overwritten. Say first that the workspace decides whether contacts that carry the tag and automations keyed on the old name follow the new name, so one contact and the automations are checked afterwards.
- Remove: `nirvani_tag_delete`, for a workspace admin only. It is destructive and permanent: the tag comes off every contact that has it, and automations keyed on it stop matching. Name the tag and ask the admin to confirm that one delete.

## Step 3: custom fields, field folders and custom values

Read with `nirvani_custom_fields_list` for the contact and deal fields with their types and choices, and `nirvani_custom_values_list` for the shared merge fields such as the office phone or the booking link. Every change in this step is for a workspace admin only.

- Add a field: `nirvani_custom_field_create` on contacts or on deals. It is marked destructive because it cannot be put right afterwards: a contact or deal field's type and its choices cannot be changed after creation. So read back the name, the type and every choice, and call it only once the admin has confirmed all three.
- Rename a field: `nirvani_custom_field_update` once the admin has confirmed the new name. It is destructive: the old name is overwritten. It changes the name or the placeholder and nothing else.
- Remove a field: `nirvani_custom_field_delete`. It is destructive and permanent: the value the field holds on every record goes with it, and forms, automations and templates that use the field stop getting a value. Name the field and ask the admin to confirm that one delete.
- Field folders exist here for businesses and custom objects only. Folders of contact and deal fields are arranged in the workspace's settings, so say that and offer nothing for them. For a business or a custom object, `nirvani_object_schemas_list` gives the object key and `nirvani_custom_field_folders_list` reads its folders. Then `nirvani_custom_field_folder_create`, `nirvani_custom_field_folder_update` (a rename) or `nirvani_custom_field_folder_delete` (an empty folder only, and permanent), each once the admin has confirmed that one item. The rename and the delete are destructive.
- Add a custom value: `nirvani_custom_value_create` once the admin has confirmed the name and the value.
- Change a custom value: `nirvani_custom_value_update`. It is destructive: the old value is overwritten everywhere it is used, straight away, and is not kept anywhere. Show the current value beside the new one and ask the admin to confirm.
- Remove a custom value: `nirvani_custom_value_delete`. It is destructive and permanent: every message, template and automation that uses its merge key shows nothing in its place from then on. Ask the admin to confirm that one delete.

## Step 4: pipelines and stages

Read with `nirvani_pipelines_list`, and show each pipeline with its stages in order. Every change in this step is for a workspace admin only.

- Add a pipeline: `nirvani_pipeline_create` once the admin has confirmed its name and its stages in order.
- Change a pipeline: `nirvani_pipeline_update` once the admin has confirmed the exact change. It is destructive: what it replaces is not kept. It renames the pipeline, or renames, adds and removes stages. New stages go to the end. A stage is removed only when it holds no deal of any status: the deals are moved first. At least one stage has to remain.
- Remove a pipeline: `nirvani_pipeline_delete`. It is destructive and permanent, and a pipeline that still holds a deal of any status is refused. Name the pipeline and ask the admin to confirm that one delete.

## Step 5: calendars, calendar groups, rooms and equipment

Read with `nirvani_calendars_list`, `nirvani_calendar_groups_list` and `nirvani_calendar_resources_list`, which lists rooms and equipment separately by kind. `nirvani_calendar_get` reads one calendar's appointment length, team and opening hours. Every change in this step is for a workspace admin only.

- Add a calendar: `nirvani_calendar_create` once the admin has confirmed its name, appointment length, opening hours and team. It is created inactive unless the admin asks for it to be active, so nobody books on it before it has been checked.
- Change a calendar: `nirvani_calendar_update` once the admin has confirmed the exact change. It is destructive: what people can book changes straight away, and opening hours are replaced whole when passed.
- Remove a calendar: `nirvani_calendar_delete`. It is destructive and permanent. The calendar has to be inactive first, one with an appointment in the next 12 months is refused, and booking links that point at it stop working. Ask the admin to confirm that one delete.
- Calendar groups: `nirvani_calendar_group_create` (it starts with no calendars in it), `nirvani_calendar_group_update` or `nirvani_calendar_group_delete` (an empty group only, and permanent), each once the admin has confirmed that one item. The change and the delete are destructive. Say before the yes that a new address ending breaks every booking link to the group that is already out.
- Rooms and equipment: `nirvani_calendar_resource_create`, `nirvani_calendar_resource_update` or `nirvani_calendar_resource_delete`, each once the admin has confirmed that one item. The change and the delete are destructive. Say before the yes that once a room or a piece of equipment serves a calendar, that calendar can only be booked while it is free. One that still serves a calendar cannot be deleted: it is taken off its calendars first. A delete is permanent.

## Step 6: appointment reminders

These are the messages a calendar sends by itself about its appointments: confirmations, reminders before and follow-ups after. They message real customers, so this step is slower on purpose, and every change in it is for a workspace admin only.

Read with `nirvani_calendar_notifications_list` for each calendar the user names. Show who gets each message, on which channel, when, and its wording.

- Add one: show the exact wording, the channel, who receives it and when it goes out, and ask the admin to confirm all four. The wording comes from the admin; a suggestion from you is labelled DRAFT and the admin sends back the final wording. Only then call `nirvani_calendar_notification_create` once, with active false, so the new reminder is saved switched off. It is destructive once it is active: real customers receive it. Pass active true only when the admin says, in so many words, to start it straight away, after hearing that it then goes out for every appointment on that calendar. A reminder needs how long before the appointment it goes out, a follow-up needs how long after, and no other type takes a timing.
- Change one, or switch one on or off: show the exact new wording, the channel, who receives it and when it goes out, and ask the admin to confirm. Then call `nirvani_calendar_notification_update` once. It is destructive: real customers receive the changed message from then on. Its type, channel and receiver stay as they are.
- Remove one: `nirvani_calendar_notification_delete`. It is destructive and permanent, and customers with an appointment already booked no longer get it either. Ask the admin to confirm that one delete.

## Step 7: email templates

Read with `nirvani_email_templates_list`. Templates and their folders come back in one list.

- Add one: show the name, the subject and the whole body, then `nirvani_email_template_create` once the user has confirmed them. Any member with write access can add one. Nothing is sent.
- Change one: `nirvani_email_template_update`, for a workspace admin only. It is destructive: every email sent from the template afterwards carries the change, and a new body replaces the whole body. So show the whole new body in the plan. Say before the yes that on most connections the template is read first and only what was asked for changes, and that on some connections a change can only replace the whole body, with the stored body neither shown first nor read back; the tool's answer says which applies. Ask the admin to confirm with that said. When the answer says the body has to be passed, change nothing else: get the whole new body from the admin and a yes to replacing the stored one unseen, then call it once more. When the answer names something it did not change, repeat it. A template made in the design editor keeps its design: its content is changed in the workspace.
- Remove one: `nirvani_email_template_delete`, for a workspace admin only. It is destructive and permanent. Ask the admin to confirm that one delete. A folder of templates is removed in the workspace.

## Step 8: invoice templates

Read with `nirvani_invoice_templates_list`, and `nirvani_invoice_template_get` for one template's lines, discount and terms. `nirvani_invoice_settings_get` shows the prefixes, terms and due days printed on invoices; no tool here changes those settings.

- Add one: `nirvani_invoice_template_create` once the user has confirmed its name, lines, discount and terms. Any member with write access can add one. No invoice is made or sent.
- Change one: `nirvani_invoice_template_update` once the user has confirmed the exact change. It is destructive: what the template held before is overwritten, and a new list of lines replaces all of its lines.
- No tool here removes an invoice template. Say so, and that it is removed in the workspace.

## Step 9: products, prices and product collections

Read with `nirvani_products_list`, `nirvani_product_get` for one product's prices, and `nirvani_product_collections_list`. This step sets up what the workspace sells. It bills nobody.

- Add a product: `nirvani_product_create` once the user has confirmed its name and type. It has no price until one is added.
- Add a price: `nirvani_price_create` once the user has confirmed the amount, the currency and whether it is one time or recurring. Never guess an amount.
- Change a product: `nirvani_product_update` once the user has confirmed the exact change. It is destructive: it overwrites the fields passed.
- Change a price: `nirvani_price_update`, for a workspace admin only, once the admin has confirmed the new amount. It is destructive: the old amount is overwritten.
- Remove a price or a product: `nirvani_price_delete` or `nirvani_product_delete`, each for a workspace admin only, destructive and permanent. Deleting a product deletes all of its prices. Ask the admin to confirm that one delete.
- Collections: `nirvani_product_collection_create` or `nirvani_product_collection_update`, each once the user has confirmed that one item. The update is destructive: it overwrites what is passed, and a new address ending breaks links that are already out. `nirvani_product_collection_delete` is for a workspace admin only, destructive and permanent; no product is deleted with it. Ask the admin to confirm that one delete.

## Step 10: trigger links

Read with `nirvani_trigger_links_list`.

- Add one: `nirvani_trigger_link_create` once the user has confirmed its name and the address it leads to. Any member with write access can add one.
- Change one: `nirvani_trigger_link_update`, for a workspace admin only, once the admin has confirmed the new address. It is destructive: messages already sent lead to the new address from then on.
- Remove one: `nirvani_trigger_link_delete`, for a workspace admin only. It is destructive and permanent: messages already sent that carry the link stop leading anywhere, and automations that start on its click stop starting. Ask the admin to confirm that one delete.

## Close

End with three short lists: what was changed, with ids; what was left for a workspace admin, as the plan they would run; and what was skipped and why.

## Rules

- One change per yes. A yes to one item is not a yes to the next, and a yes to an area is not a yes to its changes.
- Every delete here is permanent. Say what goes with it before the yes, and never delete in bulk.
- No tool here removes an invoice template or a kind of link between records. Do not make either as a trial.
- This walk never sends a message, charges a card, takes a payment, refunds, cancels a subscription or touches a user or a password. A request for one of those is not part of it.
- Each write is a single attempt. After an error or an unclear answer, read the area's list again before trying a second time, so nothing is made twice.
- Never invent a name, a choice, a price, a time or a wording. Use what the user gave.
- When a tool answers that the workspace has not granted access to an area yet, or that the user's own access does not cover it, note it in one line, skip that area and carry on with the rest. One area that cannot be read never stops the walk.
- Do not paste raw JSON.
