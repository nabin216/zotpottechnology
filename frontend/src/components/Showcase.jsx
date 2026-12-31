import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Arrow } from './ServiceIcons'
import { FlowIcon } from './Visuals'
import Photo from './Photo'
import { teamFlows } from '../data/teamFlows'
import { integrationGroups } from '../data/integrations'

// ─── Hero: describe a task, carry it into the contact form ───
const starters = [
  { label: 'Chase invoices', text: 'When an invoice is overdue, send a polite reminder and tell me if they still have not paid after two weeks.' },
  { label: 'Answer enquiries', text: 'When someone messages us after hours, answer common questions and offer them a time to book.' },
  { label: 'Follow up leads', text: 'When a new lead comes in from our ads, reply straight away and add them to our CRM.' },
]

export function TaskBox() {
  const [task, setTask] = useState('')
  const navigate = useNavigate()
  const submit = (e) => {
    e.preventDefault()
    // Router state, not the address bar: what people type stays private.
    navigate('/contact', { state: { task: task.trim() } })
  }
  return (
    <form className="task-box" onSubmit={submit}>
      <label htmlFor="task">What would you like to stop doing by hand?</label>
      <div className="task-field">
        <textarea id="task" rows={3} maxLength={1000} value={task} onChange={e => setTask(e.target.value)} placeholder="Every Friday I copy orders from email into a spreadsheet…" />
        <button type="submit" className="button button-primary">Ask us how <Arrow /></button>
      </div>
      <div className="task-starters" role="group" aria-label="Example tasks">
        {starters.map(s => <button type="button" key={s.label} onClick={() => setTask(s.text)}>{s.label}</button>)}
      </div>
    </form>
  )
}

// Accessible tabs: arrow keys move, only the active tab is in the tab order.
function useTabs(count) {
  const [active, setActive] = useState(0)
  const onKeyDown = (e) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]
    if (!step) return
    e.preventDefault()
    const next = (active + step + count) % count
    setActive(next)
    e.currentTarget.querySelectorAll('[role=tab]')[next].focus()
  }
  return { active, setActive, onKeyDown }
}

// ─── Workflows by team ───
// Node centres on a 1000×440 grid. On phones they become a vertical list.
const spots = [[95, 180], [290, 180], [500, 85], [500, 285], [710, 180], [905, 180]]
const wires = [
  'M130 180 H255', 'M325 180 C400 180 390 85 465 85', 'M325 180 C400 180 390 285 465 285',
  'M535 85 C610 85 600 180 675 180', 'M535 285 C610 285 600 180 675 180', 'M745 180 H870',
]
const order = [0, 1, 2, 2, 3, 4]

export function TeamWorkflows() {
  const { active, setActive, onKeyDown } = useTabs(teamFlows.length)
  const f = teamFlows[active]
  return (
    <div className="team">
      <div className="team-tabs" role="tablist" aria-label="Choose a team" onKeyDown={onKeyDown}>
        {teamFlows.map((t, i) => (
          <button key={t.id} type="button" role="tab" id={`team-${t.id}`} aria-selected={i === active} aria-controls="team-panel" tabIndex={i === active ? 0 : -1} onClick={() => setActive(i)}>{t.tab}</button>
        ))}
      </div>
      <div className="team-panel" role="tabpanel" id="team-panel" aria-labelledby={`team-${f.id}`} key={f.id}>
        <div className="team-story">
          <Photo name={f.photo} alt={f.photoAlt} sizes="(max-width: 900px) 100vw, 320px" />
          <h3>{f.title}</h3>
          <p>{f.text}</p>
          <Link className="text-link" to={f.to}>See how we build it <Arrow /></Link>
        </div>
        <div className="team-canvas">
          <svg viewBox="0 0 1000 440" preserveAspectRatio="none" aria-hidden="true">{wires.map(d => <path d={d} key={d} />)}</svg>
          <ol>
            {f.nodes.map((n, i) => (
              <li key={n.label} className={i === 4 ? 'is-person' : ''} style={{ '--x': `${spots[i][0] / 10}%`, '--y': `${spots[i][1] / 4.4}%`, '--s': order[i] }}>
                <span className="team-node"><FlowIcon name={n.icon} /></span>
                <span>{n.label}</span>
              </li>
            ))}
          </ol>
          <p className="team-why"><strong>Why did it stop here?</strong>{f.why}</p>
        </div>
      </div>
    </div>
  )
}

// ─── Tools we connect ───
export function ToolWall() {
  return (
    <div className="tool-wall">
      {integrationGroups.slice(0, 8).map(g => (
        <div key={g.name}>
          <span className="recipe-icon"><FlowIcon name={g.icon} /></span>
          <h3>{g.name}</h3>
          <p>{g.tools.slice(0, 4).join(', ')}</p>
        </div>
      ))}
    </div>
  )
}

// ─── What control looks like: three views of the same day ───
const dayLog = [
  ['07:52', 'Answered a WhatsApp enquiry', 'Done'],
  ['09:10', 'Booked Thursday 14:00, updated the CRM', 'Done'],
  ['11:34', 'Sent a payment reminder', 'Done'],
  ['13:05', 'Refund of £85 requested', 'Waiting for you'],
  ['16:20', 'Sent tomorrow’s reminders', 'Done'],
]
const views = [
  {
    title: 'See everything it did', text: 'Each action is listed with the time and the result, in plain words.',
    panel: (
      <ol className="view-log">
        {dayLog.map(([t, x, s]) => <li key={t}><time>{t}</time><span>{x}</span><em className={s === 'Done' ? '' : 'is-wait'}>{s}</em></li>)}
      </ol>
    ),
  },
  {
    title: 'Approve what matters', text: 'Sensitive steps arrive with the reason and the facts. You say yes or no.',
    panel: (
      <div className="view-card">
        <strong>Approve a refund of £85?</strong>
        <dl>
          <div><dt>Reason</dt><dd>Item arrived damaged, photo attached</dd></div>
          <div><dt>Policy</dt><dd>Refund allowed within 30 days</dd></div>
          <div><dt>Why you</dt><dd>Over the £50 limit you set</dd></div>
        </dl>
        <p className="view-choices" aria-hidden="true"><span>Approve</span><span>Decline</span></p>
      </div>
    ),
  },
  {
    title: 'Fix problems quickly', text: 'If a connected tool goes down, the work is kept and the right person is told.',
    panel: (
      <div className="view-card is-error">
        <strong>Calendar did not respond</strong>
        <dl>
          <div><dt>10:02</dt><dd>Booking step failed, details kept</dd></div>
          <div><dt>10:03</dt><dd>Your team was alerted by email</dd></div>
          <div><dt>10:07</dt><dd>Tried again, booking confirmed</dd></div>
        </dl>
        <p className="view-ok">Nothing was lost</p>
      </div>
    ),
  },
]

export function ControlViews() {
  const { active, setActive, onKeyDown } = useTabs(views.length)
  return (
    <div className="views">
      <div className="views-tabs" role="tablist" aria-label="Ways to stay in control" aria-orientation="vertical" onKeyDown={onKeyDown}>
        {views.map((v, i) => (
          <button key={v.title} type="button" role="tab" id={`view-${i}`} aria-selected={i === active} aria-controls="view-panel" tabIndex={i === active ? 0 : -1} onClick={() => setActive(i)}>
            <strong>{v.title}</strong><span>{v.text}</span>
          </button>
        ))}
      </div>
      <div className="views-panel" role="tabpanel" id="view-panel" aria-labelledby={`view-${active}`}>
        <p className="views-note">Example, not client data</p>
        <div key={active}>{views[active].panel}</div>
      </div>
    </div>
  )
}

// ─── Where are you now? ───
const stages = [
  { icon: 'form', title: 'We do it all by hand', text: 'Start with one job that wastes time every week. We find it with you, build it and show your team how it works.', link: 'Book a free audit', to: '/business-automation#audit' },
  { icon: 'refresh', title: 'We have automations, but they break', text: 'We repair what you have, add alerts and move it to a better platform if that makes sense.', link: 'See managed automation', to: '/services/managed-automation' },
  { icon: 'shield', title: 'We use AI and worry about risk', text: 'We check what your AI tools and agents can reach, test for misuse and set sensible limits.', link: 'See agentic security', to: '/security' },
]
export function StartingPoints() {
  return (
    <div className="stages">
      {stages.map(s => (
        <Link to={s.to} key={s.title}>
          <span className="recipe-icon"><FlowIcon name={s.icon} /></span>
          <h3>{s.title}</h3>
          <p>{s.text}</p>
          <span className="solution-link">{s.link} <Arrow /></span>
        </Link>
      ))}
    </div>
  )
}
