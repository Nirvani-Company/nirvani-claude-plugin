---
name: nirvani-sales
description: Use when the user works on contacts, leads, deals, pipelines, follow-up tasks, businesses (companies) or followers in their Nirvani workspace. Covers finding or creating a contact without a duplicate, one contact's timeline, opening and moving deals through pipeline stages, creating and completing tasks, tagging, assigning owners, bulk changes behind a dry run, putting a contact on a business, and custom object records. Load nirvani-workspace first for the shared safety rules.
---

# Sales in Nirvani: contacts, deals and tasks

The shared rules (confirm before any write, writes that are sent once, do not disturb, error answers) are in the nirvani-workspace skill. This skill adds what is specific to contacts, deals, tasks, businesses and followers.

## Tools in this area

| Job | Read | Write |
| --- | --- | --- |
| Contacts | `nirvani_contacts_search`, `nirvani_contact_get`, `nirvani_contact_find_duplicate`, `nirvani_contact_notes_list`, `nirvani_contact_timeline` | `nirvani_contact_create`, `nirvani_contact_update`, `nirvani_contact_add_note`, `nirvani_contact_note_update`, `nirvani_contact_note_delete`, `nirvani_contact_delete` (admin only) |
| Tags | `nirvani_tags_list` | `nirvani_contact_add_tags`, `nirvani_contact_remove_tags`, `nirvani_contacts_bulk_tag`, `nirvani_tag_create`, `nirvani_tag_update` (admin only), `nirvani_tag_delete` (admin only) |
| Deals | `nirvani_pipelines_list`, `nirvani_opportunities_search`, `nirvani_opportunity_get` | `nirvani_opportunity_create`, `nirvani_opportunity_update`, `nirvani_opportunity_upsert`, `nirvani_opportunity_delete` (admin only) |
| Pipelines | `nirvani_pipelines_list` | `nirvani_pipeline_create`, `nirvani_pipeline_update`, `nirvani_pipeline_delete` (all admin only; see nirvani-workspace) |
| Bulk changes | none | `nirvani_contacts_bulk_update`, `nirvani_contacts_bulk_workflow_add`, `nirvani_opportunities_bulk_update` |
| Tasks | `nirvani_contact_tasks_list`, `nirvani_tasks_search`, `nirvani_tasks_completed_report` | `nirvani_contact_task_create`, `nirvani_contact_task_complete`, `nirvani_contact_task_update`, `nirvani_contact_task_delete` |
| Followers | `nirvani_users_list` | `nirvani_contact_followers_add`, `nirvani_contact_followers_remove`, `nirvani_opportunity_followers_add`, `nirvani_opportunity_followers_remove` |
| Businesses and custom records | `nirvani_businesses_list`, `nirvani_business_get`, `nirvani_object_schemas_list`, `nirvani_object_records_search`, `nirvani_object_record_get`, `nirvani_associations_list`, `nirvani_record_relations_list` | `nirvani_business_create`, `nirvani_business_update`, `nirvani_contact_business_link`, `nirvani_contact_business_unlink`, `nirvani_object_record_create`, `nirvani_object_record_update`, `nirvani_object_record_delete` (admin only), `nirvani_record_relation_create` (admin only), `nirvani_record_relation_delete` (admin only), `nirvani_association_create` (admin only; see nirvani-workspace) |

The README marks which of these are destructive. Updates overwrite the fields you pass; deletes are permanent.

## Id lookup chain

1. Contact: `nirvani_contacts_search` (query, limit up to 50, page) returns contact ids. Leave the query out to list recent contacts.
2. Pipeline and stage: `nirvani_pipelines_list` returns pipelineId and each pipelineStageId. Map the user's stage words ("proposal sent") to a stage id from this list.
3. Deal: `nirvani_opportunities_search` (query, pipelineId, pipelineStageId, status, contactId) returns opportunityId. Status defaults to open; pass "all" to include won, lost and abandoned.
4. Owner or assignee: `nirvani_users_list` returns the user id that assignedTo and followers take.
5. Task: `nirvani_contact_tasks_list` for one contact, or `nirvani_tasks_search` across the workspace (assignedTo, contactId, completed, query, dueFrom, dueTo).
6. Custom records: `nirvani_object_schemas_list` returns the object key that the record tools take.

## Gotchas

- **Duplicates.** Call `nirvani_contact_find_duplicate` with the email or phone before `nirvani_contact_create`. If one exists, update it with `nirvani_contact_update` instead. No tool merges two contacts; that is done in the workspace.
- **Tags on an update replace the list.** Never pass tags to `nirvani_contact_update`: it replaces the contact's whole tag list. Add with `nirvani_contact_add_tags` and take off with `nirvani_contact_remove_tags`.
- **A new contact can get an automated email.** When speed to lead is on, creating a contact with an email may send them its first email within minutes. Read `nirvani_speed_to_lead_status` and say so in the plan before the yes.
- **Create or upsert a deal.** `nirvani_opportunity_create` always makes a new deal. `nirvani_opportunity_upsert` matches by contact and pipeline and overwrites the deal the contact already has there, so use it only when the user wants one deal per contact per pipeline, and say that an existing deal would be changed.
- **Deal status values** are open, won, lost and abandoned. Marking a deal won sets off won deal invoicing when a workspace admin has switched it on: an invoice is drafted, or created and sent to the customer, by its mode. Read `nirvani_won_deal_invoicing_status` and put that in the plan before the yes (see nirvani-automations).
- **Deal value** is a number in the workspace currency. Never guess one; leave it out when the user gave none.
- **Task due dates** take YYYY-MM-DD (the end of that day in the workspace timezone) or a full ISO 8601 time.
- **Task search by due date** reads the 500 tasks with the latest due dates and says when older matches may be missing. Pass that note on.
- **Creating a task is a single attempt.** After an answer that did not confirm it, check `nirvani_contact_tasks_list` before creating it again.
- **Bulk tagging** changes up to 100 contacts at once, with no dry run, and can start or stop automations keyed on the tag. Read the contact list back and confirm.
- **The three bulk tools default to a dry run and cap at 50.** `nirvani_contacts_bulk_update` sets the owner, the lead source or custom field values, and never a name, an email, a phone number or tags. `nirvani_contacts_bulk_workflow_add` enrolls contacts in one published workflow, which can message every one of them; the dry run cannot see who is already in the workflow. `nirvani_opportunities_bulk_update` moves deals to one stage, sets one status, or both; the stage has to belong to the pipeline each deal is in, and marking deals won can start the automations for won deals. Run the dry run, show every record, get a yes to that list, then send the real run with the token and the count. The steps are in nirvani-workspace under Bulk tools.
- **A contact's timeline** (`nirvani_contact_timeline`) is one list in date order: messages, appointments, notes, tasks, deals and invoices. It reads the newest messages of the three most recent conversations and the first page of the deals and of the invoices, and says when a part held more.
- **A contact is on one business at a time.** `nirvani_contact_business_link` replaces the business the contact was on, so it is destructive: name both and confirm. `nirvani_contact_business_unlink` takes the contact off; both records stay. The answer names the business from before, so the link can be put back.
- **Followers** take 1 to 10 team member ids at a time.
- **Contacts and deals** have their own tools. The object record tools are for businesses and the workspace's own custom objects.
- **Deleting** a contact or a deal is destructive, permanent and for a workspace admin only. Offer closing the deal as lost instead.

## Worked examples

**"Add Priya Nair from Harbor Physio as a lead, she wants the onboarding package."**
1. `nirvani_contact_find_duplicate` with her email or phone. None found.
2. `nirvani_pipelines_list`; one pipeline, first stage "New lead".
3. Show the plan: new contact (name, company, email), deal "Harbor Physio onboarding" in New lead with no value because none was given, task "Follow up with Priya" due tomorrow, owned by the user as matched by email in `nirvani_users_list`. `nirvani_speed_to_lead_status` says it is on, so the plan adds: "creating this contact may send her the first email". Ask the user to confirm.
4. After the yes: `nirvani_contact_create`, then `nirvani_opportunity_create` with the new contactId, then `nirvani_contact_task_create`. Report the three ids.

**"Move Lakeside Dental to Proposal Sent and set it to 6,000."**
1. `nirvani_opportunities_search` with query "Lakeside Dental". One open deal.
2. `nirvani_pipelines_list` to find the stage id for Proposal Sent in that deal's pipeline.
3. Say: "Move Lakeside Dental from Discovery to Proposal Sent and set the value to 6,000?" This overwrites both fields.
4. After the yes: `nirvani_opportunity_update` with opportunityId, pipelineStageId and monetaryValue.

**"What is on my plate this week?"**
1. `nirvani_whoami` for the user's email and the timezone; `nirvani_users_list` to find their user id.
2. `nirvani_tasks_search` with assignedTo, completed false and dueTo set to the end of the week.
3. Show overdue first, then by day, with the contact for each.

For a full pipeline review use the pipeline review command; for one person's full picture use the contact command; for everything about one deal before a call use the deal-desk command; to onboard a client with their business, deal, tasks and first appointment use the new-client command. `nirvani_deal_owner_report` gives the pipeline per owner and `nirvani_team_report` the work per team member; see nirvani-reports.
