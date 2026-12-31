// Lightweight graphics for the home page: inline SVG and CSS only, so they
// prerender, load instantly and need no image files.

const flowIcons = {
  message: <path d="M5 6h14a2 2 0 012 2v7a2 2 0 01-2 2h-6l-4 3v-3H5a2 2 0 01-2-2V8a2 2 0 012-2z" />,
  spark: <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM18 15l.8 2.2L21 18l-2.2.8L18 21l-.8-2.2L15 18l2.2-.8z" />,
  calendar: <><rect x="3.5" y="5" width="17" height="15" rx="2.5" /><path d="M3.5 10h17M8 3v4M16 3v4M8.5 14.5l2 2 4-4" /></>,
  bell: <path d="M6 16V11a6 6 0 1112 0v5l1.5 2h-15zM10 20.5a2 2 0 004 0" />,
  star: <path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z" />,
  tag: <><path d="M3.5 12.5V5a1.5 1.5 0 011.5-1.5h7.5l8 8a1.5 1.5 0 010 2.1l-7.4 7.4a1.5 1.5 0 01-2.1 0z" /><circle cx="8" cy="8" r="1.5" /></>,
  key: <><circle cx="8" cy="15" r="4.5" /><path d="M11.2 11.8L20 3M16 7l3 3M18 5l2 2" /></>,
  life: <><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="3.5" /><path d="M5.9 5.9l3.6 3.6M14.5 14.5l3.6 3.6M18.1 5.9l-3.6 3.6M9.5 14.5l-3.6 3.6" /></>,
  shield: <><path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.2-7.5 9.5-4.3-1.3-7.5-4.9-7.5-9.5V6z" /><path d="M8.5 12l2.5 2.5 4.5-5" /></>,
  whatsapp: <><path d="M4.5 19.5l1.2-3.6A8 8 0 1112 20a8 8 0 01-4-1.1z" /><path d="M9.2 8.6c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.6 1.4c.1.2 0 .4-.1.6l-.5.6c.6 1.2 1.6 2.1 2.8 2.7l.6-.6c.2-.2.4-.2.6-.1l1.4.6c.3.1.4.3.4.5v.5c0 .3-.1.6-.5.8-1.6.8-6.4-1.3-7.1-6.1z" /></>,
  form: <><rect x="3.5" y="4.5" width="17" height="15" rx="2.5" /><path d="M3.5 9h17M7 13h6M7 16h3.5" /></>,
  help: <><circle cx="12" cy="12" r="8.5" /><path d="M9.6 9.4a2.5 2.5 0 014.8.9c0 1.7-2.4 2.1-2.4 3.5M12 16.8h.01" /></>,
  check: <><circle cx="12" cy="12" r="8.5" /><path d="M8.3 12.3l2.5 2.5 5-5.2" /></>,
  layers: <path d="M12 3.5l8.5 4.3-8.5 4.4-8.5-4.4zM3.5 12l8.5 4.4 8.5-4.4M3.5 16.2l8.5 4.3 8.5-4.3" />,
  mail: <><rect x="3.5" y="5.5" width="17" height="13" rx="2" /><path d="M4 7l8 6 8-6" /></>,
  send: <path d="M20.5 3.5L3.5 10.6l6.7 2.7 2.7 6.7zM10.2 13.3l4.6-4.6" />,
  users: <><circle cx="9" cy="8.5" r="3.2" /><path d="M3.5 19c.6-3 2.8-4.6 5.5-4.6s4.9 1.6 5.5 4.6" /><circle cx="16.5" cy="9.5" r="2.5" /><path d="M16.5 14.4c2 .1 3.5 1.4 4 3.6" /></>,
  chip: <><rect x="6.5" y="6.5" width="11" height="11" rx="2" /><path d="M9.5 3v3.5M14.5 3v3.5M9.5 17.5V21M14.5 17.5V21M3 9.5h3.5M3 14.5h3.5M17.5 9.5H21M17.5 14.5H21" /></>,
  laptop: <><rect x="4.5" y="5" width="15" height="10.5" rx="1.5" /><path d="M2.5 19h19l-1.5-3.5H4z" /></>,
  doc: <><path d="M6.5 3.5h7l4 4V20a.5.5 0 01-.5.5H6.5A.5.5 0 016 20V4a.5.5 0 01.5-.5z" /><path d="M13.5 3.5v4h4M9 12h6M9 15.5h6" /></>,
  headset: <><path d="M4.5 14v-2a7.5 7.5 0 0115 0v2" /><rect x="3.5" y="13.5" width="4" height="6" rx="1.5" /><rect x="16.5" y="13.5" width="4" height="6" rx="1.5" /><path d="M18.5 19.5c0 1-1.5 1.5-4 1.5" /></>,
  target: <><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="4.5" /><path d="M12 12h.01" /></>,
  chart: <path d="M4 20V11M10 20V5M16 20v-6M2.5 20.5h19" />,
  invoice: <><path d="M6 3.5h12v17l-2.4-1.5-2.4 1.5-2.4-1.5-2.4 1.5L6 19z" /><path d="M9 8h6M9 11.5h6M9 15h3" /></>,
  box: <><path d="M12 3.5l8 4.2v8.6l-8 4.2-8-4.2V7.7z" /><path d="M4 7.7l8 4.3 8-4.3M12 12v8.5" /></>,
  power: <path d="M12 3.5v8M7 6.5a7.5 7.5 0 1010 0" />,
  list: <path d="M9 6.5h11M9 12h11M9 17.5h11M4.5 6.5h.01M4.5 12h.01M4.5 17.5h.01" />,
  refresh: <path d="M19.5 12a7.5 7.5 0 01-13.2 4.9M4.5 12a7.5 7.5 0 0113.2-4.9M17.5 3.5v3.8h-3.8M6.5 20.5v-3.8h3.8" />,
}

export function FlowIcon({ name }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {flowIcons[name]}
    </svg>
  )
}

// Hero diagram: one enquiry from first message to follow-up. Nodes are
// positioned on a 914×545 design grid (percentages, so it scales with the
// window); the same nodes stack vertically on phones. `step` is the order in
// which nodes light up as the example run plays.
const W = 914
const H = 545
const box = (x, y, w, h) => ({ '--x': `${(x / W) * 100}%`, '--y': `${(y / H) * 100}%`, '--w': `${(w / W) * 100}%`, '--h': `${(h / H) * 100}%` })

const nodes = [
  { id: 'whatsapp', icon: 'whatsapp', title: 'WhatsApp', pos: box(234, 8, 186, 40), pair: true, step: 0 },
  { id: 'form', icon: 'form', title: 'Website form', pos: box(484, 8, 187, 40), pair: true },
  { id: 'ai', icon: 'spark', title: 'AI enquiry assistant', note: 'Answers questions · collects details', pos: box(298, 82, 311, 58), kind: 'ai', step: 1 },
  { id: 'decide', icon: 'help', title: 'Ready to book?', pos: box(345, 162, 219, 39), kind: 'decision', step: 2 },
  { id: 'yes', title: 'Yes', pos: box(252, 194, 54, 22), kind: 'label', step: 3 },
  { id: 'needs', title: 'Needs help', pos: box(599, 193, 94, 24), kind: 'label warn' },
  { id: 'notify', icon: 'users', title: 'Notify your team', note: 'Human handoff', pos: box(560, 238, 236, 57), kind: 'warn', aside: true },
  { id: 'calendar', icon: 'calendar', title: 'Check calendar', pos: box(168, 232, 229, 40), step: 3 },
  { id: 'confirm', icon: 'check', title: 'Confirm booking', pos: box(168, 290, 229, 40), step: 4 },
  { id: 'crm', icon: 'layers', title: 'Update CRM', pos: box(76, 362, 199, 40), pair: true, step: 5 },
  { id: 'mail', icon: 'mail', title: 'Send confirmation', pos: box(330, 362, 217, 40), pair: true, step: 5 },
  { id: 'reminder', icon: 'bell', title: 'Schedule reminder', pos: box(177, 436, 253, 40), step: 6 },
  { id: 'follow', icon: 'send', title: 'Follow up', pos: box(177, 494, 257, 40), step: 7 },
]

// Connector lines on the same design grid. Each path ends at a node edge.
const wires = [
  'M327 48 V58 Q327 64 333 64 H447 Q453 64 453 70 V80',
  'M577 48 V58 Q577 64 571 64 H459 Q453 64 453 70',
  'M453 140 V159',
  'M345 181 H292 Q282 181 282 189 V193',
  'M282 216 V229',
  'M564 181 H636 Q646 181 646 189 V192',
  'M646 217 V235',
  'M282 272 V287',
  'M282 330 V340 Q282 346 276 346 H181 Q175 346 175 352 V359',
  'M282 340 Q282 346 288 346 H432 Q438 346 438 352 V359',
  'M175 402 V410 Q175 416 181 416 H297 Q303 416 303 422 V433',
  'M438 402 V410 Q438 416 432 416 H309 Q303 416 303 422',
  'M303 476 V491',
]

// What the status line says as the example run plays.
const log = [
  '21:47 · New enquiry on WhatsApp',
  '21:47 · AI assistant replied in seconds',
  '21:48 · Booked Tue 10:30 · calendar and CRM updated',
  '21:48 · Reminder scheduled · follow-up queued',
]

export function LiveFlow() {
  return (
    <figure className="wf" aria-label="Example automation run: an enquiry from WhatsApp or the website form is answered by an AI assistant. If the customer is ready to book, the calendar is checked, the booking confirmed, the CRM updated, a confirmation sent, a reminder scheduled and a follow-up sent. If they need help, your team is notified.">
      <div className="wf-bar" aria-hidden="true">
        <span className="wf-dots"><i /><i /><i /></span>
        <strong>enquiry-to-booking</strong>
        <span className="wf-live">Example run</span>
      </div>
      <div className="wf-canvas" aria-hidden="true">
        <svg className="wf-wires" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
          {wires.map(d => <path key={d} d={d} />)}
        </svg>
        {nodes.map(n => (
          <div
            key={n.id}
            className={`wf-node wf-${n.id} ${n.kind ? n.kind.split(' ').map(k => `is-${k}`).join(' ') : ''} ${n.pair ? 'is-pair' : ''} ${n.aside ? 'is-aside' : ''} ${n.step != null ? 'is-run' : ''}`}
            style={{ ...n.pos, '--s': n.step ?? 0 }}
          >
            {n.icon && <span className="wf-icon"><FlowIcon name={n.icon} /></span>}
            <span className="wf-text">
              <strong>{n.title}</strong>
              {n.note && <small>{n.note}</small>}
            </span>
          </div>
        ))}
      </div>
      <div className="wf-log" aria-hidden="true">
        {log.map((line, i) => <span key={line} style={{ '--s': i }}>{line}</span>)}
      </div>
    </figure>
  )
}
