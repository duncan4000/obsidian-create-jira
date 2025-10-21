# TODO

multiline, ie spliut up each enter, run code multiple times create multiple jiras. 




Obsidian → Jira QuickAdd Integration

This plugin/script setup allows you to quickly create Jira issues directly from Obsidian notes using QuickAdd. Issues can include frontmatter labels, epic linking, and a link back to the originating Obsidian note. A Cloudflare Worker handles the Jira API requests securely.

Features

Create Jira issues from selected text or a prompted summary.

Include Obsidian note URL in Jira description.

Automatically read frontmatter fields and map them to Jira labels:

projectcode

client

tags (array or string)

Supports Epic linking based on a frontmatter project field.

Stores Jira credentials and worker secret securely in Cloudflare Worker.

Cross-origin safe (CORS enabled) for Obsidian fetch calls.

Preserves cursor position and selection while generating Jira issues.

Requirements

Obsidian with QuickAdd
 plugin installed.

Cloudflare account to deploy the worker.

Jira account with API token.

Setup
1. Cloudflare Worker

Create a worker with the following environment variables:

WORKER_SECRET: Your secret key for authenticating Obsidian requests.

JIRA_EMAIL: Jira account email.

JIRA_API_TOKEN: Jira API token.

Use this worker script:  

2. Jira Config File in Obsidian

Create _Templates/jiraconfig.json in your vault:

{
  "workerBaseUrl": "https://YOUR_WORKER_URL",
  "jiraEmail": "your-email@domain.com",
  "projectKey": "DS2",
  "issueType": "Task",
  "epicLinkField": "parent",
  "workerSecret": "YOUR_SECRET"
}


QuickAdd Script (createjira.js)

Save this as a User Script in QuickAdd:

sage

Open a note in Obsidian.

Highlight text for the Jira summary (optional).

Trigger QuickAdd → Create Jira Issue.

Jira issue is created in the configured project.

Obsidian note now contains a reference: JIRA:-<ticketKey>.

Notes

Only frontmatter fields present are mapped as Jira labels.

Epic creation is automatic if the frontmatter project exists.

The script and worker use secure headers to prevent unauthorized access.

Supports Obsidian URLs in Jira descriptions.
