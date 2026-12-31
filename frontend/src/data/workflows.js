// Example workflows for the "Workflow ideas" page and the home page.
// These show what can be built. They are not client projects.
//
//   team    – filter on the ideas page (must be listed in `teams`)
//   trigger – what starts the workflow
//   steps   – what happens next, in order
//   person  – where a human stays in charge
//   service – category id from services.js, used for the quote link
//   home    – true shows it on the home page

export const teams = ['Customer care', 'Sales & ads', 'Finance', 'People & HR', 'Operations', 'IT & security']

export const workflows = [
  {
    id: 'after-hours-enquiries', team: 'Customer care', icon: 'message', home: true,
    title: 'Answer enquiries after hours',
    trigger: 'A customer messages on WhatsApp or your website',
    steps: ['AI answers from your own information', 'Checks the calendar and offers a slot', 'Books it and sends a confirmation'],
    person: 'Complaints and unusual requests go to your team',
    service: 'ai-agents',
  },
  {
    id: 'no-shows', team: 'Customer care', icon: 'calendar',
    title: 'Cut down on no-shows',
    trigger: 'An appointment is booked',
    steps: ['Confirmation goes out straight away', 'Reminder the day before, with a reschedule link', 'Freed slots are offered to a waiting list'],
    person: 'You set the cancellation rules',
    service: 'workflow-automation',
  },
  {
    id: 'inbox-triage', team: 'Customer care', icon: 'mail',
    title: 'Sort a busy support inbox',
    trigger: 'An email reaches your shared inbox',
    steps: ['AI labels the topic and urgency', 'Looks up the customer and order', 'Drafts a reply for the right person'],
    person: 'Your team reads and sends every reply',
    service: 'ai-agents',
  },
  {
    id: 'ad-leads', team: 'Sales & ads', icon: 'target', home: true,
    title: 'Turn ad clicks into conversations',
    trigger: 'Someone fills in a Google or Meta lead form',
    steps: ['Lead is added to your CRM', 'A personal reply goes out in seconds', 'Follow-ups run until they answer or opt out'],
    person: 'Sales gets an alert for the hottest leads',
    service: 'sales-marketing-automation',
  },
  {
    id: 'quote-follow-up', team: 'Sales & ads', icon: 'send',
    title: 'Follow up every quote',
    trigger: 'A quote is sent and not answered',
    steps: ['A friendly nudge after three days', 'A second message with common questions', 'The deal is updated in your CRM'],
    person: 'Any reply stops the messages and alerts you',
    service: 'sales-marketing-automation',
  },
  {
    id: 'campaign-watch', team: 'Sales & ads', icon: 'chart',
    title: 'Watch ad spend for you',
    trigger: 'Every morning at 7:00',
    steps: ['Spend and leads are collected from each platform', 'Compared with your targets', 'A short summary lands in Slack or email'],
    person: 'You approve any budget or campaign change',
    service: 'sales-marketing-automation',
  },
  {
    id: 'late-invoices', team: 'Finance', icon: 'invoice', home: true,
    title: 'Chase late invoices politely',
    trigger: 'An invoice passes its due date',
    steps: ['A reminder is sent in your wording', 'Tone gets firmer on your schedule', 'Everything stops when payment arrives'],
    person: 'You choose who is never chased automatically',
    service: 'finance-document-automation',
  },
  {
    id: 'supplier-invoices', team: 'Finance', icon: 'doc',
    title: 'Enter supplier invoices',
    trigger: 'An invoice arrives as a PDF or photo',
    steps: ['AI reads supplier, amounts and VAT', 'Matches it to the purchase order', 'Creates a draft bill in your accounts'],
    person: 'A manager approves before anything is paid',
    service: 'finance-document-automation',
  },
  {
    id: 'new-starters', team: 'People & HR', icon: 'users', home: true,
    title: 'Get new starters ready for day one',
    trigger: 'A candidate accepts an offer',
    steps: ['Contract and forms are sent to sign', 'Accounts and equipment are requested', 'A first-week plan is shared with the manager'],
    person: 'HR approves the contract before it is sent',
    service: 'workflow-automation',
  },
  {
    id: 'staff-questions', team: 'People & HR', icon: 'help',
    title: 'Answer everyday staff questions',
    trigger: 'An employee asks in Teams or Slack',
    steps: ['The assistant searches your policies', 'Replies with the answer and its source', 'Opens a request if one is needed'],
    person: 'Personal and sensitive topics go to HR',
    service: 'ai-agents',
  },
  {
    id: 'low-stock', team: 'Operations', icon: 'box', home: true,
    title: 'Reorder before stock runs out',
    trigger: 'Stock drops below your minimum',
    steps: ['Recent sales are checked', 'A purchase order is drafted', 'Delivery dates are updated everywhere'],
    person: 'A buyer approves the order',
    service: 'integrations',
  },
  {
    id: 'job-updates', team: 'Operations', icon: 'refresh',
    title: 'Keep customers posted on their job',
    trigger: 'A job or order changes status',
    steps: ['The customer gets a clear update', 'Your calendar and job sheet are changed', 'A review request follows completion'],
    person: 'Delays are checked before the customer hears',
    service: 'workflow-automation',
  },
  {
    id: 'monday-report', team: 'Operations', icon: 'chart',
    title: 'Write the Monday report',
    trigger: 'Every Monday at 6:00',
    steps: ['Figures are pulled from each system', 'Errors and gaps are flagged', 'A one-page summary reaches your inbox'],
    person: 'You decide which numbers matter',
    service: 'reporting-automation',
  },
  {
    id: 'leavers', team: 'IT & security', icon: 'key', home: true,
    title: 'Close accounts when people leave',
    trigger: 'HR records a leaving date',
    steps: ['Access is listed across your systems', 'Accounts are closed on the right day', 'A record is kept for audits'],
    person: 'IT confirms before accounts are removed',
    service: 'agentic-security',
  },
  {
    id: 'security-alerts', team: 'IT & security', icon: 'shield',
    title: 'Sort security alerts',
    trigger: 'A monitoring tool raises an alert',
    steps: ['Duplicates and known noise are grouped', 'Details about the user and device are added', 'Urgent alerts reach the person on duty'],
    person: 'Your team decides how to respond',
    service: 'cybersecurity',
  },
]
