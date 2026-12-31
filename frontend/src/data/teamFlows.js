// One example workflow per team, drawn on the home page. Illustrative only.
// Nodes always follow the same path: start → think → two actions → person → done.
export const teamFlows = [
  {
    id: 'care', tab: 'Customer care', photo: 'service', photoAlt: 'A customer being served at a counter',
    title: 'Refunds, sorted fairly', text: 'The assistant finds the order and checks your policy. Small refunds go through. Larger ones come to you with the facts attached.',
    nodes: [
      { icon: 'message', label: 'Refund request' }, { icon: 'spark', label: 'AI reads the message' },
      { icon: 'box', label: 'Find the order' }, { icon: 'doc', label: 'Check refund policy' },
      { icon: 'users', label: 'Manager approves' }, { icon: 'send', label: 'Customer told' },
    ],
    why: 'The refund is over your £50 limit, so a manager decides.', to: '/services/ai-agents',
  },
  {
    id: 'sales', tab: 'Sales & ads', photo: 'sales', photoAlt: 'A sales team talking through ideas at a whiteboard',
    title: 'Ad leads, answered first', text: 'A lead from Google or Meta gets a reply in seconds, lands in your CRM and reaches the right salesperson with a summary.',
    nodes: [
      { icon: 'target', label: 'New ad lead' }, { icon: 'spark', label: 'AI scores the lead' },
      { icon: 'layers', label: 'Add to CRM' }, { icon: 'mail', label: 'Send first reply' },
      { icon: 'users', label: 'Salesperson calls' }, { icon: 'chart', label: 'Campaign updated' },
    ],
    why: 'They asked for a price this week, so sales is alerted now.', to: '/services/sales-marketing-automation',
  },
  {
    id: 'finance', tab: 'Finance', photo: 'payments', photoAlt: 'A person holding a bank card while using a laptop',
    title: 'Supplier invoices, checked twice', text: 'Invoices are read, matched to the order and drafted in your accounts. Nothing is paid until a person says so.',
    nodes: [
      { icon: 'invoice', label: 'Invoice arrives' }, { icon: 'spark', label: 'AI reads the details' },
      { icon: 'list', label: 'Match the order' }, { icon: 'shield', label: 'Check for duplicates' },
      { icon: 'users', label: 'Finance approves' }, { icon: 'check', label: 'Bill is drafted' },
    ],
    why: 'The total is £40 more than the order, so finance takes a look.', to: '/services/finance-document-automation',
  },
  {
    id: 'hr', tab: 'People & HR', photo: 'people', photoAlt: 'A smiling manager in a striped jacket',
    title: 'New starters, ready on day one', text: 'An accepted offer sets everything in motion: contract, accounts, equipment and a plan for the first week.',
    nodes: [
      { icon: 'users', label: 'Offer accepted' }, { icon: 'spark', label: 'AI prepares the plan' },
      { icon: 'doc', label: 'Draft the contract' }, { icon: 'key', label: 'Request accounts' },
      { icon: 'users', label: 'HR approves' }, { icon: 'calendar', label: 'First week booked' },
    ],
    why: 'Contracts always wait for HR before they are sent.', to: '/services/workflow-automation',
  },
  {
    id: 'it', tab: 'IT & security', photo: 'engineers', photoAlt: 'Two colleagues looking closely at a computer screen',
    title: 'Security alerts, without the noise', text: 'Repeats are grouped and each alert gets the context your team needs. Urgent ones reach the person on duty.',
    nodes: [
      { icon: 'bell', label: 'Alert raised' }, { icon: 'spark', label: 'AI groups repeats' },
      { icon: 'laptop', label: 'Look up device' }, { icon: 'key', label: 'Check recent logins' },
      { icon: 'users', label: 'Engineer decides' }, { icon: 'shield', label: 'Action recorded' },
    ],
    why: 'Blocking a user affects their work, so an engineer confirms it.', to: '/security',
  },
]
