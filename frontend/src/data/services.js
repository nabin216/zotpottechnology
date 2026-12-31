// Every service, package and price on the site comes from this file.
// Edit prices here and every page (home, services, detail pages, pricing,
// contact form) updates automatically.
//
// Package fields:
//   price  – a number in US dollars, or null for "Custom quote"
//   from   – true shows "From" before the price
//   unit   – '' for one-time, or e.g. '/month', '/hour'
//   popular – highlights the package as "Most popular"

const LIME = '#c8ff3e'
const SKY = '#4cc4ff'
const AMBER = '#ffb545'

export const categories = [
  // ─── Automate the work ───
  {
    id: 'workflow-automation',
    name: 'Workflow Automation',
    short: 'Workflow Automation',
    color: LIME,
    tagline: 'The repeat jobs, done without anyone doing them.',
    summary:
      'We connect the tools you already use so enquiries, bookings, reminders, approvals and handovers move along by themselves. Start with one workflow and add more when it has earned its keep.',
    offerings: [
      'Enquiry capture and instant replies',
      'Online booking, reminders and rescheduling',
      'Staff onboarding and offboarding steps',
      'Approval requests by email, Slack or Teams',
      'Order, stock and delivery updates',
      'Task creation and handovers between teams',
      'Email, SMS and WhatsApp notifications',
      'n8n, Zapier, Make and Power Automate builds',
      'Repairing or rebuilding automations that keep failing',
    ],
    tools: ['n8n', 'Zapier', 'Make', 'Power Automate', 'Slack', 'Microsoft Teams', 'Google Workspace'],
    packages: [
      {
        name: 'Single Workflow',
        price: 349,
        from: true,
        unit: '',
        description: 'Automate one repetitive process from start to finish.',
        features: [
          'Process mapping call',
          'One automated workflow',
          'Up to 4 connected apps',
          'Alerts if a step fails',
          'Short handover video',
        ],
        timeline: '3–7 days',
      },
      {
        name: 'Workflow Bundle',
        price: 899,
        from: true,
        unit: '',
        popular: true,
        description: 'Three connected workflows for a small team.',
        features: [
          'Review of how your team works today',
          'Three automated workflows',
          'Up to 8 connected apps',
          'Approval steps where you want them',
          'Team training session',
          '60 days of support and monitoring',
        ],
        timeline: '2–3 weeks',
      },
      {
        name: 'Department Automation',
        price: 2499,
        from: true,
        unit: '',
        description: 'Automate how a whole department runs, step by step.',
        features: [
          'Process workshop with your team',
          'Up to 8 automated workflows',
          'Roles, permissions and audit trail',
          'Test environment before go-live',
          'Documentation and staff training',
          '60 days of support and monitoring',
        ],
        timeline: '4–8 weeks',
      },
    ],
    addons: [
      { name: 'Additional workflow', price: 199, from: true, unit: '' },
      { name: 'Repair an existing automation', price: 149, from: true, unit: '' },
      { name: 'Move workflows between platforms', price: 299, from: true, unit: '' },
    ],
    exclusions: [
      'Automation platform subscriptions and message fees (SMS, WhatsApp)',
      'Setting up the tools being connected, unless added to the scope',
      'New workflows or steps after sign-off (quoted separately)',
    ],
    ongoingCosts: [
      'Automation platform: free to about $50 per month for most small businesses, more at high volume',
      'Optional monitoring and support from $79 per month',
    ],
    faqs: [
      {
        q: 'Which platform will you use?',
        a: 'Whichever suits your budget, volume and data rules. n8n can run on your own server, Zapier and Make are quick to edit yourself, and Power Automate fits companies already on Microsoft 365. We explain the choice before you commit.',
      },
      {
        q: 'What happens when a workflow fails?',
        a: 'Every workflow we build sends an alert when a step fails and keeps the item, so nothing vanishes silently. On a monitoring plan we pick it up and fix it. Otherwise the alert goes to the person you choose.',
      },
    ],
  },
  {
    id: 'sales-marketing-automation',
    name: 'Sales, Ads & Marketing Automation',
    short: 'Sales & Ads Automation',
    color: LIME,
    tagline: 'Every lead answered, followed up and tracked.',
    summary:
      'Leads from your ads, website and social channels go straight into your CRM, get a fast reply and are followed up on schedule. You see which campaigns bring enquiries without building the report by hand.',
    offerings: [
      'Google Ads and Meta lead forms sent to your CRM',
      'Instant lead replies by email, SMS or WhatsApp',
      'Lead scoring and routing to the right person',
      'Quote follow-ups and reminders',
      'Campaign alerts when spend or results change',
      'Automated ad and marketing reports',
      'Social media scheduling with approval',
      'Review requests after a job or order',
      'Email sequences for opted-in contacts',
    ],
    tools: ['Google Ads', 'Meta Ads', 'HubSpot', 'Pipedrive', 'Mailchimp', 'Brevo', 'n8n'],
    packages: [
      {
        name: 'Lead Follow-up',
        price: 449,
        from: true,
        unit: '',
        description: 'Reply to every new lead quickly and chase the quiet ones.',
        features: [
          'One lead source connected to your CRM or sheet',
          'Instant reply in your tone of voice',
          'Up to 3 scheduled follow-ups',
          'Stops when the lead replies or opts out',
          'Alert to your team for hot leads',
        ],
        timeline: '1 week',
      },
      {
        name: 'Ads to CRM',
        price: 999,
        from: true,
        unit: '',
        popular: true,
        description: 'Connect ad campaigns to leads, sales and reporting.',
        features: [
          'Google Ads and Meta lead forms connected',
          'Lead scoring and routing',
          'Follow-up sequence',
          'Conversion data sent back to your ads',
          'Weekly campaign report by email',
        ],
        timeline: '2–3 weeks',
      },
      {
        name: 'Revenue Engine',
        price: 2499,
        from: true,
        unit: '',
        description: 'Marketing, sales and customer care working from one pipeline.',
        features: [
          'Everything in Ads to CRM',
          'Quote and proposal automation',
          'Review and repeat-business workflows',
          'Content scheduling with approval',
          'Live sales and marketing dashboard',
        ],
        timeline: '4–6 weeks',
      },
    ],
    addons: [
      { name: 'Additional lead source', price: 149, from: true, unit: '' },
      { name: 'Automated review requests', price: 249, from: true, unit: '' },
      { name: 'CRM set-up and data import', price: 499, from: true, unit: '' },
    ],
    notes: [
      'We automate how leads are handled and reported. We cannot guarantee ad results, sales figures or search rankings.',
      'Marketing messages go only to people you are allowed to contact, and every message includes a way to opt out.',
    ],
    exclusions: [
      'Advertising spend paid to Google or Meta',
      'Day-to-day management of your ad campaigns',
      'CRM and email platform subscriptions',
    ],
    ongoingCosts: [
      'CRM and email platform fees, based on contacts and users',
      'SMS and WhatsApp message fees, billed by the provider',
      'Optional monitoring and support from $79 per month',
    ],
    faqs: [
      {
        q: 'Can you work with my marketing agency?',
        a: 'Yes. Your agency can keep running the campaigns. We connect what happens after the click: capture, reply, follow-up and reporting.',
      },
      {
        q: 'Will customers know a message is automated?',
        a: 'That is your choice for simple confirmations. When an AI assistant is having a conversation, we recommend saying so and always offering a person.',
      },
    ],
  },
  {
    id: 'finance-document-automation',
    name: 'Finance & Document Automation',
    short: 'Finance & Documents',
    color: LIME,
    tagline: 'Invoices sent, paperwork read, payments chased.',
    summary:
      'Invoices, receipts, forms and contracts are read, checked and filed for you, with payment reminders sent on time. Anything unusual waits for a person to approve.',
    offerings: [
      'Invoice creation from jobs, orders or timesheets',
      'Polite payment reminders on a schedule',
      'Supplier invoice and receipt capture',
      'Purchase approvals with spending limits',
      'Data extraction from PDFs, forms and emails',
      'Contract and document generation from templates',
      'Filing in SharePoint, Google Drive or your own system',
      'Month-end checklists and exception reports',
    ],
    tools: ['Xero', 'QuickBooks', 'Sage', 'Stripe', 'SharePoint', 'Google Drive', 'Anthropic Claude'],
    packages: [
      {
        name: 'Invoice Reminders',
        price: 349,
        from: true,
        unit: '',
        description: 'Stop chasing late payments by hand.',
        features: [
          'Connected to your accounting software',
          'Reminder schedule in your wording',
          'Stops as soon as an invoice is paid',
          'Weekly summary of who owes what',
        ],
        timeline: '3–7 days',
      },
      {
        name: 'Document Processing',
        price: 1499,
        from: true,
        unit: '',
        popular: true,
        description: 'AI reads your documents and enters the data for you.',
        features: [
          'One document type, such as supplier invoices',
          'Data extracted and checked against your rules',
          'Unclear items sent to a person',
          'Results sent to your accounts or database',
          'Accuracy tested on your own samples',
        ],
        timeline: '2–4 weeks',
      },
      {
        name: 'Finance Operations',
        price: 3499,
        from: true,
        unit: '',
        description: 'Purchase to payment, with approvals and a full record.',
        features: [
          'Several document types',
          'Multi-step approvals with limits',
          'Supplier and duplicate-invoice checks',
          'Audit trail of every decision',
          'Reports for management and month end',
        ],
        timeline: '5–8 weeks',
      },
    ],
    addons: [
      { name: 'Additional document type', price: 499, from: true, unit: '' },
      { name: 'Contract or quote generation', price: 349, from: true, unit: '' },
    ],
    notes: [
      'We automate the paperwork. We do not give accounting, tax or legal advice, and no payment leaves your account without a person approving it.',
    ],
    exclusions: [
      'Accounting software and AI usage fees',
      'Bookkeeping, tax returns or accounting advice',
      'Correcting historic records, unless added to the scope',
    ],
    ongoingCosts: [
      'AI usage per document, billed by the provider to your account',
      'Optional monitoring and support from $79 per month',
    ],
    faqs: [
      {
        q: 'How accurate is AI at reading documents?',
        a: 'It depends on the quality and variety of your documents, so we test on your own samples and show you the results first. Low-confidence items always go to a person instead of being guessed.',
      },
    ],
  },

  // ─── AI agents and connected data ───
  {
    id: 'ai-agents',
    name: 'AI Agents & Chatbots',
    short: 'AI Agents',
    color: SKY,
    tagline: 'Assistants that answer, look things up and act.',
    summary:
      'A chatbot answers customers day and night. An AI agent goes further: it can look up an order, book a slot or draft a reply using the tools you allow. We build both, with clear limits and a person on hand.',
    offerings: [
      'Website and WhatsApp customer assistants',
      'AI agents connected to approved business tools',
      'Inbox triage and drafted replies',
      'Internal assistants that answer from your documents',
      'Lead qualification and appointment setting',
      'Support ticket sorting and summaries',
      'Meeting notes turned into tasks',
      'Multi-agent workflows for larger teams',
    ],
    tools: ['Anthropic Claude', 'OpenAI', 'Google Gemini', 'n8n', 'WhatsApp Business', 'Python', 'MCP'],
    packages: [
      {
        name: 'AI Website Chatbot',
        price: 599,
        from: true,
        unit: '',
        description: 'Answers customer questions 24/7 from your own information.',
        features: [
          'Set up with your website, FAQs and documents',
          'Lead capture and hand-off to your team',
          'Branded chat widget',
          'Conversation logs',
          'Monthly tuning for the first 30 days',
        ],
        timeline: '1–2 weeks',
      },
      {
        name: 'AI Agent',
        price: 1499,
        from: true,
        unit: '',
        popular: true,
        description: 'One agent that completes a real task in your tools.',
        features: [
          'Discovery and data review',
          'One agent with up to 4 approved tools',
          'Human approval for sensitive actions',
          'Least-access permissions and activity log',
          'Tested against misuse before launch',
          '30 days of tuning',
        ],
        timeline: '2–5 weeks',
      },
      {
        name: 'Multi-Agent System',
        price: 4999,
        from: true,
        unit: '',
        description: 'Several agents working together across departments.',
        features: [
          'Workshop and phased rollout plan',
          'Specialist agents with separate permissions',
          'Integration with your core systems',
          'Quality tests run before every change',
          'Security review and staff training',
        ],
        timeline: '8–14 weeks',
      },
    ],
    addons: [
      { name: 'Add WhatsApp or Instagram to a chatbot', price: 249, from: true, unit: '' },
      { name: 'Additional tool for an agent', price: 249, from: true, unit: '' },
      { name: 'Private assistant for your company documents', price: 1499, from: true, unit: '' },
    ],
    exclusions: [
      'AI model usage and messaging fees',
      'Writing or cleaning large knowledge bases, unless added to the scope',
      'Changes to the systems an agent connects to',
    ],
    ongoingCosts: [
      'AI model usage: about $10–$100 per month for most small businesses, billed by the provider',
      'Optional monitoring, tuning and support from $79 per month',
    ],
    faqs: [
      {
        q: 'What is the difference between a chatbot and an AI agent?',
        a: 'A chatbot answers questions. An agent can also do things, such as check a calendar or update a record. That makes it more useful and also riskier, which is why every agent we build has limited access and approval steps.',
      },
      {
        q: 'Can AI give a customer a wrong answer?',
        a: 'Yes, any AI can make mistakes. We limit answers to your own information, test with real questions, tell it to hand over when unsure and keep logs so you can check. High-stakes replies can wait for a person.',
      },
    ],
  },
  {
    id: 'integrations',
    name: 'System Integrations & Custom Tools',
    short: 'Integrations & Tools',
    color: SKY,
    tagline: 'One version of the truth across every system.',
    summary:
      'When your CRM, accounts, stock and booking systems do not talk to each other, people end up copying data between them. We connect them, and build the missing piece when no off-the-shelf tool fits.',
    offerings: [
      'CRM, ERP, accounting and e-commerce integrations',
      'Two-way data sync between systems',
      'APIs and webhooks for older software',
      'Internal portals and approval screens',
      'Booking, stock and job management tools',
      'Customer self-service portals',
      'Data migration between systems',
    ],
    tools: ['REST APIs', 'HubSpot', 'Salesforce', 'Dynamics 365', 'Shopify', 'PostgreSQL', 'Node.js', 'Python'],
    packages: [
      {
        name: 'System Integration',
        price: 399,
        from: true,
        unit: '',
        description: 'Connect two systems so data moves by itself.',
        features: [
          'Two systems with supported APIs',
          'One-way or two-way sync',
          'Duplicate and error handling',
          'Alerts when a sync fails',
        ],
        timeline: '1–2 weeks',
      },
      {
        name: 'Internal Tool',
        price: 3999,
        from: true,
        unit: '',
        popular: true,
        description: 'A custom portal or system that replaces shared spreadsheets.',
        features: [
          'Requirements workshop',
          'User roles and permissions',
          'Built-in automations and alerts',
          'Reports and data export',
          '60 days of free support after launch',
        ],
        timeline: '6–10 weeks',
      },
      {
        name: 'Integration Platform',
        price: null,
        from: false,
        unit: '',
        description: 'A managed integration layer for companies with many systems.',
        features: [
          'Review of every system and data flow',
          'Central integration platform',
          'Single sign-on and access controls',
          'Development, test and live environments',
          'Documentation for your IT team',
        ],
        timeline: 'Scoped with you',
      },
    ],
    addons: [
      { name: 'Data migration', price: 499, from: true, unit: '' },
      { name: 'Additional system on an integration', price: 299, from: true, unit: '' },
      { name: 'Ongoing development', price: 25, from: true, unit: '/hour' },
    ],
    exclusions: [
      'Hosting, database and third-party API fees',
      'Software licences for the systems being connected',
      'Features outside the agreed written scope',
    ],
    ongoingCosts: [
      'Hosting: typically $20–$200 per month for a custom tool, depending on usage',
      'Optional monitoring and support from $79 per month',
    ],
    faqs: [
      {
        q: 'Our software is old. Can it still be connected?',
        a: 'Often, yes. If there is no API we look at file exports, database access or email-based options, and tell you honestly if replacing the software would cost less.',
      },
      {
        q: 'Who owns the source code?',
        a: 'You do, once the project is paid for. The code is delivered to your own repository and you are free to host, change or hand it to another team.',
      },
    ],
  },
  {
    id: 'reporting-automation',
    name: 'Reporting & Data Automation',
    short: 'Reporting & Data',
    color: SKY,
    tagline: 'The Monday report, ready before Monday.',
    summary:
      'Numbers are collected from your sales, finance and operations tools, cleaned and sent to the right people on schedule. Dashboards show what is happening now, without copying and pasting.',
    offerings: [
      'Scheduled reports by email, Slack or Teams',
      'Live sales, finance and operations dashboards',
      'Excel and Google Sheets automation',
      'Data collection and clean-up',
      'Alerts when a number moves outside its limits',
      'Plain-English AI summaries of your figures',
      'Central database for scattered data',
    ],
    tools: ['Power BI', 'Looker Studio', 'Excel', 'Google Sheets', 'SQL', 'Python'],
    packages: [
      {
        name: 'Spreadsheet Automation',
        price: 199,
        from: true,
        unit: '',
        description: 'Make your Excel or Google Sheets do the work for you.',
        features: [
          'Formulas, templates and validation',
          'Automated imports and clean-up',
          'Summary sheet with charts',
          'Short training video',
        ],
        timeline: '3–5 days',
      },
      {
        name: 'Live Dashboard',
        price: 599,
        from: true,
        unit: '',
        popular: true,
        description: 'An interactive dashboard that refreshes itself.',
        features: [
          'Up to 3 data sources',
          'Up to 4 report pages',
          'Filters and drill-downs',
          'Scheduled data refresh',
          'Handover and training',
        ],
        timeline: '1–2 weeks',
      },
      {
        name: 'Reporting System',
        price: 1499,
        from: true,
        unit: '',
        description: 'Automated management reporting across the company.',
        features: [
          'Data cleaning and modelling',
          'Central database or data model',
          'Dashboards by team with access rules',
          'Automated email reports and alerts',
          'Documentation',
        ],
        timeline: '3–5 weeks',
      },
    ],
    addons: [
      { name: 'Automated weekly or monthly report', price: 299, from: true, unit: '' },
      { name: 'Data cleaning (one-off)', price: 149, from: true, unit: '' },
      { name: 'Dashboard support and updates', price: 99, from: true, unit: '/month' },
    ],
    exclusions: [
      'Power BI, Microsoft 365 or other software licences',
      'Fixing problems in the systems that produce the data',
      'Report changes after handover, unless on a plan',
    ],
    ongoingCosts: [
      'Power BI Pro licences from Microsoft for sharing dashboards, if Power BI is used',
      'Optional dashboard support from $99 per month',
    ],
    faqs: [
      {
        q: 'Do I need a Power BI licence?',
        a: 'To share dashboards inside your organisation you will usually need Power BI Pro licences from Microsoft. If you prefer a free option, we can often build the same in Looker Studio or Google Sheets.',
      },
    ],
  },

  // ─── Secure and run it ───
  {
    id: 'agentic-security',
    name: 'AI & Agentic Security',
    short: 'Agentic Security',
    color: AMBER,
    tagline: 'Give AI agents a job, not the keys.',
    summary:
      'AI agents read messages, open files and take actions, which gives attackers a new way in. We review, test and lock down agents and automations, whether we built them or someone else did.',
    offerings: [
      'Security reviews of AI agents and chatbots',
      'Prompt-injection and misuse testing',
      'Agent permission and tool-access design',
      'Human approval rules for risky actions',
      'API key, password and secret clean-up',
      'Activity logging, alerts and off switches',
      'Reviews of n8n, Zapier, Make and MCP connections',
      'Safe-use AI policy for your staff',
      'Checks on where your data goes and who can see it',
    ],
    tools: ['OWASP guidance', 'n8n', 'Microsoft Entra ID', 'Google Workspace', 'Anthropic Claude', 'OpenAI', 'Splunk'],
    packages: [
      {
        name: 'Agent Safety Check',
        price: 399,
        from: true,
        unit: '',
        description: 'A focused check of one chatbot, agent or automation.',
        features: [
          'Permission and tool-access review',
          'Exposed keys and data check',
          'Basic prompt-injection tests',
          'Plain-English report',
          'Prioritised fix list',
        ],
        timeline: '3–5 days',
      },
      {
        name: 'Agentic Security Review',
        price: 1499,
        from: true,
        unit: '',
        popular: true,
        description: 'A deeper test of your agents and everything they can reach.',
        features: [
          'Up to 5 agents or key workflows',
          'Map of tools, data and permissions',
          'Prompt-injection and data-leak testing',
          'Risk rating for each finding',
          'Fix guidance and review call',
          'One re-test after fixes',
        ],
        timeline: '2–3 weeks',
      },
      {
        name: 'AI Security Programme',
        price: null,
        from: false,
        unit: '',
        description: 'Rules, controls and monitoring for company-wide AI use.',
        features: [
          'List of AI tools and agents in use',
          'AI usage policy and approval process',
          'Central access control and logging',
          'Incident response plan for AI',
          'Regular testing and staff training',
        ],
        timeline: 'Scoped with you',
      },
    ],
    addons: [
      { name: 'AI usage policy for staff', price: 299, from: true, unit: '' },
      { name: 'Safe AI training (per session)', price: 299, from: true, unit: '' },
      { name: 'Additional agent in a review', price: 249, from: true, unit: '' },
    ],
    notes: [
      'We test only systems you own or have written permission to test, within an agreed scope.',
      'No one can make an AI agent completely risk-free. We reduce what can go wrong, limit the damage and make problems visible.',
    ],
    exclusions: [
      'Making the fixes (we give guidance, and can quote to do them)',
      'Compliance certification or audit sign-off',
      'Security tool licences',
    ],
    ongoingCosts: [
      'AI usage during testing, billed by your provider',
      'Optional repeat tests, quoted on request',
    ],
    faqs: [
      {
        q: 'What is prompt injection?',
        a: 'It is when someone hides instructions in a message, web page or document so your AI follows them instead of you. For example, an email could tell an inbox agent to forward private files. We test for this and limit what an agent could do if it were fooled.',
      },
      {
        q: 'Can you review an agent you did not build?',
        a: 'Yes. We need access to its settings, connected tools and logs, plus written permission from the owner of the system.',
      },
    ],
  },
  {
    id: 'cybersecurity',
    name: 'Cybersecurity for Connected Systems',
    short: 'Cybersecurity',
    color: AMBER,
    tagline: 'Find and fix weaknesses before attackers do.',
    summary:
      'Automation joins your systems together, so each one needs to be sound. We review websites, cloud accounts and access, set up monitoring and train your team. Every finding explains how to fix it.',
    offerings: [
      'Website and web application security reviews',
      'Vulnerability scanning and fix guidance',
      'Cloud and Microsoft 365 configuration reviews',
      'User access and multi-factor sign-in checks',
      'Firewall and network reviews',
      'SIEM set-up and log monitoring',
      'Automated security alerts and response steps',
      'Security policies and risk assessments',
      'Security awareness training',
    ],
    tools: ['Splunk', 'Wazuh', 'OWASP ZAP', 'Nessus', 'Burp Suite', 'AWS', 'Azure'],
    packages: [
      {
        name: 'Website Security Check',
        price: 299,
        from: false,
        unit: '',
        description: 'A non-intrusive health check of your website and domain.',
        features: [
          'SSL, headers and DNS configuration',
          'Outdated software and plugin check',
          'Automated vulnerability scan',
          'Plain-English report',
          'Prioritised fix list',
        ],
        timeline: '3–5 days',
      },
      {
        name: 'Security Assessment',
        price: 999,
        from: true,
        unit: '',
        popular: true,
        description: 'A deeper review of your web app, cloud and network set-up.',
        features: [
          'Web application security review',
          'Cloud and firewall configuration review',
          'Vulnerability scanning',
          'Risk rating for each finding',
          'Fix guidance and review call',
        ],
        timeline: '1–2 weeks',
      },
      {
        name: 'Monitoring & Alert Automation',
        price: 1999,
        from: true,
        unit: '',
        description: 'Central logs, with alerts that reach the right person.',
        features: [
          'SIEM deployment (Splunk or Wazuh)',
          'Log sources connected',
          'Dashboards and alert rules',
          'Automated first-response steps',
          'Incident playbook and team training',
        ],
        timeline: '2–4 weeks',
      },
    ],
    addons: [
      { name: 'Security awareness training (per session)', price: 299, from: true, unit: '' },
      { name: 'Security policies and risk assessment', price: 499, from: true, unit: '' },
      { name: 'Penetration testing (authorised scope only)', price: null, from: false, unit: '' },
    ],
    notes: [
      'Penetration testing and any intrusive testing are carried out only with explicit written authorisation from the system owner and an agreed scope.',
      'Our assessments help you prepare for standards such as ISO 27001 or SOC 2, but they are not a certification. We never promise compliance outcomes.',
    ],
    exclusions: [
      'Fixing the issues found (we provide guidance, and can quote for fixes separately)',
      'Penetration testing, unless separately authorised and scoped in writing',
      'Compliance certification or audit sign-off',
      'Security tool licences (e.g. Splunk)',
    ],
    ongoingCosts: [
      'SIEM or monitoring tool licences, if a paid tool is chosen',
      'Optional periodic re-checks, quoted on request',
    ],
    faqs: [
      {
        q: 'Will a security check affect my live website?',
        a: 'The Website Security Check is non-intrusive and safe to run on a live site. Deeper testing is scheduled with you in advance and only within the scope you authorise in writing.',
      },
      {
        q: 'Do you provide a certificate after the assessment?',
        a: 'We provide a detailed report and a summary letter describing what was tested. We are not a certification body, so we do not issue compliance certificates.',
      },
    ],
  },
  {
    id: 'managed-automation',
    name: 'Managed Automation & Support',
    short: 'Managed Automation',
    color: AMBER,
    tagline: 'We keep an eye on it, so you can forget it.',
    summary:
      'Apps change, logins expire and volumes grow. We watch your automations and agents, fix what breaks, keep access tidy and suggest the next improvement, on a simple monthly plan.',
    offerings: [
      'Failure monitoring and fixes',
      'Updates when connected apps change',
      'AI agent tuning and quality checks',
      'Access and key reviews',
      'Usage and cost tracking',
      'Small changes each month',
      'Monthly report and improvement ideas',
    ],
    tools: ['n8n', 'Zapier', 'Make', 'Power Automate', 'Slack', 'Microsoft Teams'],
    packages: [
      {
        name: 'Care',
        price: 79,
        from: true,
        unit: '/month',
        description: 'Monitoring and fixes for a handful of workflows.',
        features: [
          'Up to 6 workflows',
          'Failure alerts and fixes',
          'Email support on business days',
          'Quarterly access review',
        ],
        timeline: 'Monthly, 30 days’ notice to cancel',
      },
      {
        name: 'Managed',
        price: 299,
        from: true,
        unit: '/month',
        popular: true,
        description: 'An automation team for a growing company.',
        features: [
          'Up to 20 workflows and 2 AI agents',
          'Priority support on business days',
          '4 hours of changes each month',
          'AI quality and cost checks',
          'Monthly report and review call',
        ],
        timeline: 'Monthly, 30 days’ notice to cancel',
      },
      {
        name: 'Enterprise',
        price: null,
        from: false,
        unit: '',
        description: 'Support terms built around your teams and systems.',
        features: [
          'Agreed response times',
          'Change control with your IT team',
          'Security and access reporting',
          'Regular agent testing',
          'Named contact and roadmap',
        ],
        timeline: 'Scoped with you',
      },
    ],
    addons: [
      { name: 'Additional hour of changes', price: 35, from: false, unit: '/hour' },
      { name: 'Take over automations built by someone else', price: 249, from: true, unit: '' },
      { name: 'Staff training session', price: 199, from: true, unit: '' },
    ],
    exclusions: [
      'New workflows or agents (quoted separately)',
      'Platform, AI and messaging fees',
      'Out-of-hours support, unless agreed in writing',
    ],
    ongoingCosts: [
      'The monthly plan fee',
      'Platform and AI usage fees, billed by the providers to your accounts',
    ],
    faqs: [
      {
        q: 'Do I have to take a monthly plan?',
        a: 'No. Everything is handed over with instructions and you can run it yourself. A plan makes sense when the automation matters and nobody in your team has time to watch it.',
      },
    ],
  },
]

export function getCategory(id) {
  return categories.find(c => c.id === id)
}

// Lowest priced package in a category, for "From $X" labels.
export function startingPackage(category) {
  return category.packages
    .filter(p => p.price != null)
    .reduce((min, p) => (min == null || p.price < min.price ? p : min), null)
}

// Services grouped into three business lines. Navigation, the services page,
// the pricing page and the footer all follow this grouping and order.
export const businessLines = [
  {
    id: 'automate',
    name: 'Automate the work',
    desc: 'Workflows for admin, sales, ads, finance and paperwork.',
    photo: 'workshop',
    photoAlt: 'A team planning a process with sticky notes on a wall',
    categories: ['workflow-automation', 'sales-marketing-automation', 'finance-document-automation'],
  },
  {
    id: 'agents',
    name: 'AI agents & connected data',
    desc: 'Assistants that act, systems that talk to each other and reports that build themselves.',
    photo: 'desk',
    photoAlt: 'Two colleagues working side by side at computers in a bright office',
    categories: ['ai-agents', 'integrations', 'reporting-automation'],
  },
  {
    id: 'secure',
    name: 'Secure & run it',
    desc: 'Agent safety, cybersecurity and ongoing care once everything is live.',
    photo: 'security',
    photoAlt: 'An engineer with a laptop beside racks of servers',
    categories: ['agentic-security', 'cybersecurity', 'managed-automation'],
  },
]

// Starting points by company size, shown on the home and pricing pages.
export const companyPlans = [
  {
    id: 'small',
    size: 'Small business',
    people: '1–20 people',
    price: 899,
    monthly: 79,
    photo: 'shop',
    photoAlt: 'A smiling shop owner serving a customer at the counter',
    text: 'Get evenings back. Enquiries, bookings and invoices look after themselves.',
    features: ['Three connected workflows', 'Works with the tools you have', 'Training for you and your team', 'Live in 2–3 weeks'],
    to: '/contact?service=workflow-automation&package=Workflow%20Bundle&size=small',
  },
  {
    id: 'growing',
    size: 'Growing company',
    people: '20–250 people',
    price: 3499,
    monthly: 299,
    popular: true,
    photo: 'highfive',
    photoAlt: 'Two colleagues celebrating with a high five at a desk',
    text: 'Take on more work without adding admin roles. Teams share one set of data.',
    features: ['Up to eight workflows and one AI agent', 'CRM, finance and reporting connected', 'Roles, approvals and activity log', 'Live in 6–10 weeks, in stages'],
    to: '/contact?package=Growing%20company%20plan&size=growing',
  },
  {
    id: 'large',
    size: 'Large organisation',
    people: '250+ people',
    price: null,
    monthly: null,
    photo: 'warehouse',
    photoAlt: 'A large warehouse filled with organised shelves of stock',
    text: 'Prove it in one department, then roll out with your IT and security teams.',
    features: ['Paid pilot with agreed measures', 'Single sign-on and access controls', 'Agentic security review included', 'Agreed support terms'],
    to: '/contact?package=Large%20organisation%20plan&size=large',
  },
]

// Services offered before the site focused on automation. Old links and
// search results are sent to the closest current page.
export const movedServices = {
  'web-development': '/services',
  'ui-ux-branding': '/services',
  'mobile-apps': '/services',
  'custom-software': '/services/integrations',
  'ai-automation': '/services/ai-agents',
  'data-analytics': '/services/reporting-automation',
  'digital-marketing': '/services/sales-marketing-automation',
  'cloud-devops': '/services/managed-automation',
  'it-support': '/services/managed-automation',
}

export function categoriesIn(line) {
  return line.categories.map(getCategory)
}

export function lineOf(categoryId) {
  return businessLines.find(l => l.categories.includes(categoryId))
}
