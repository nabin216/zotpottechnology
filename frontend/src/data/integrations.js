// Tools we can connect, by the job they do. Names only: these are other
// companies' products, not partners or endorsements. Keep the note on the page.
export const integrationGroups = [
  { icon: 'message', name: 'Messages & calls', use: 'Reply, notify and hand over to a person.', tools: ['WhatsApp Business', 'Gmail', 'Outlook', 'Slack', 'Microsoft Teams', 'Twilio', 'Telegram', 'Instagram'] },
  { icon: 'users', name: 'CRM & sales', use: 'Keep every lead and customer up to date.', tools: ['HubSpot', 'Salesforce', 'Pipedrive', 'Zoho CRM', 'Dynamics 365', 'Monday.com'] },
  { icon: 'target', name: 'Ads & marketing', use: 'Send leads to your team and results to your inbox.', tools: ['Google Ads', 'Meta Ads', 'LinkedIn Ads', 'Mailchimp', 'Brevo', 'Google Analytics'] },
  { icon: 'invoice', name: 'Finance & payments', use: 'Create bills, chase payments, match records.', tools: ['Xero', 'QuickBooks', 'Sage', 'Stripe', 'GoCardless', 'PayPal', 'Square'] },
  { icon: 'calendar', name: 'Bookings & calendars', use: 'Book, remind and fill cancelled slots.', tools: ['Google Calendar', 'Outlook Calendar', 'Calendly', 'Cal.com', 'Acuity Scheduling'] },
  { icon: 'box', name: 'Shops & orders', use: 'Sync stock, orders and delivery updates.', tools: ['Shopify', 'WooCommerce', 'Amazon Seller', 'eBay', 'ShipStation'] },
  { icon: 'doc', name: 'Files & documents', use: 'Read, file and create paperwork.', tools: ['Google Drive', 'SharePoint', 'OneDrive', 'Dropbox', 'DocuSign', 'Notion'] },
  { icon: 'list', name: 'Projects & support', use: 'Turn requests into tasks for the right team.', tools: ['Jira', 'Asana', 'Trello', 'ClickUp', 'Zendesk', 'Freshdesk'] },
  { icon: 'spark', name: 'AI models', use: 'Understand, summarise and draft.', tools: ['Anthropic Claude', 'OpenAI', 'Google Gemini', 'Mistral', 'Azure OpenAI', 'Self-hosted models'] },
  { icon: 'layers', name: 'Data & reporting', use: 'Collect numbers and build the report.', tools: ['Google Sheets', 'Excel', 'Airtable', 'Power BI', 'PostgreSQL', 'MySQL', 'BigQuery'] },
  { icon: 'key', name: 'Accounts & security', use: 'Control access and watch for problems.', tools: ['Microsoft Entra ID', 'Google Workspace', 'Okta', 'Splunk', 'Wazuh', 'Cloudflare'] },
  { icon: 'refresh', name: 'Automation platforms', use: 'Where your workflows run.', tools: ['n8n', 'Zapier', 'Make', 'Power Automate', 'Webhooks', 'REST APIs', 'MCP'] },
]
export const toolNames = integrationGroups.flatMap(g => g.tools)
