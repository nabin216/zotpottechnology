import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Arrow, CheckIcon } from '../components/ServiceIcons'
import { FaqList, ProjectCard } from '../components/Blocks'
import Logo from '../components/Logo'
import { usePageTitle } from '../components/usePageTitle'
import { FlowIcon, LiveFlow } from '../components/Visuals'
import { FoldPlate, LightStream, TiltGlass } from '../components/Motion'
import { getCategory } from '../data/services'
import { projects } from '../data/portfolio'
import { site } from '../data/site'
import { convert, currentCurrency, money } from '../data/currency'
import { sendEnquiry } from '../data/enquiries'
import { trackAuditConversion } from '../data/tracking'
import { commitments, generalFaqs, processSteps } from '../data/company'

const assurances = [
  { icon: 'doc', title: 'Written proposals', text: 'A clear, detailed plan before we begin.' },
  { icon: 'layers', title: 'Milestone payments', text: 'Pay in stages as the work progresses.' },
  { icon: 'headset', title: 'Support after launch', text: 'Ongoing help to keep things running.' },
]

const solutions = [
  {
    icon: 'spark',
    title: 'Automate your admin',
    text: 'Save time on everyday tasks like enquiries, bookings and reminders.',
    points: ['AI enquiry assistants', 'Online booking and reminders', 'Invoice and follow-up workflows'],
    to: '/business-automation',
  },
  {
    icon: 'laptop',
    title: 'Build a better website',
    text: 'A modern, fast website that looks great and helps customers take action.',
    points: ['WordPress, Shopify and custom builds', 'Mobile-first and search-ready', 'Enquiry forms that reach you'],
    to: '/services/web-development',
  },
  {
    icon: 'layers',
    title: 'Connect your business',
    text: 'Keep enquiries, customers and updates in one place, from CRM to email.',
    points: ['CRM and booking systems', 'Tools that talk to each other', 'Simple reporting dashboards'],
    to: '/services/custom-software',
  },
]

const journey = [
  { icon: 'message', title: 'Capture the enquiry', text: 'A customer gets in touch through your website or WhatsApp.' },
  { icon: 'calendar', title: 'Book the appointment', text: 'The system checks your availability and takes the booking.' },
  { icon: 'bell', title: 'Keep everyone updated', text: 'Confirmations and reminders go out at the right time.' },
  { icon: 'refresh', title: 'Follow up automatically', text: 'A friendly follow-up keeps the conversation going.' },
]

// An illustrative day, to show what the automations do. Not client data.
const tuesdayStats = [
  { value: '14', label: 'Enquiries answered' },
  { value: '9', label: 'Bookings made' },
  { value: '11', label: 'Reminders sent' },
  { value: '2', label: 'Passed to a person' },
]
const tuesdayLog = [
  { time: '07:52', text: 'WhatsApp enquiry answered in seconds', tag: 'AI assistant' },
  { time: '09:10', text: 'Booking confirmed, calendar and CRM updated', tag: 'Booking' },
  { time: '11:34', text: 'Payment reminder sent for an overdue invoice', tag: 'Invoices' },
  { time: '13:05', text: 'Complex quote request passed to you', tag: 'Human handoff', warn: true },
  { time: '16:20', text: 'Tomorrow’s appointment reminders sent', tag: 'Reminders' },
  { time: '21:47', text: 'After-hours enquiry booked for Thursday', tag: 'AI assistant' },
]

const homeFaqs = [
  {
    q: 'What can you automate?',
    a: 'Most repeatable admin: answering enquiries, taking bookings, sending reminders and confirmations, chasing invoices, updating your CRM and producing reports. In a free audit we show you three tasks worth automating in your business.',
  },
  {
    q: 'Can you work with my existing website?',
    a: 'Yes. We can add an enquiry assistant, booking and automations to the website and tools you already use, or rebuild the site if it is holding you back.',
  },
  ...generalFaqs.filter(f => /cost|payments|long/i.test(f.q)).slice(0, 3),
  {
    q: 'What does the free audit include?',
    a: 'A 20-minute call to look at how enquiries, bookings and admin work today, three tasks we could automate, a rough idea of the hours saved, and a fixed price if you want us to build it. No obligation.',
  },
]

// Starting prices for the meter come from the AI automation packages, so
// they always match the pricing page.
const automation = getCategory('ai-automation')
const priceOf = (list, name, fallback) => list.find(i => i.name === name)?.price ?? fallback
const WORKFLOW = priceOf(automation.packages, 'Workflow Automation', 349)
const EXTRA_WORKFLOW = priceOf(automation.addons, 'Additional workflow', 199)
const CHATBOT = priceOf(automation.packages, 'AI Website Chatbot', 599)
const MONITORING = priceOf(automation.addons, 'Automation support and monitoring', 79)

function PriceMeter() {
  const [count, setCount] = useState(2)
  const [chatbot, setChatbot] = useState(false)
  const [care, setCare] = useState(true)
  // Add up the same converted prices the pricing page shows, so they agree.
  const setup = convert(WORKFLOW) + (count - 1) * convert(EXTRA_WORKFLOW) + (chatbot ? convert(CHATBOT) : 0)
  const setupText = `${currentCurrency().symbol}${setup.toLocaleString('en-GB')}`

  return (
    <div className="meter" data-reveal>
      <div className="meter-controls">
        <label className="meter-label" htmlFor="meter-range">
          Workflows to automate
          <strong>{count}</strong>
        </label>
        <input
          id="meter-range"
          className="meter-range"
          type="range"
          min="1"
          max="6"
          step="1"
          value={count}
          style={{ '--fill': `${((count - 1) / 5) * 100}%` }}
          onChange={e => setCount(Number(e.target.value))}
        />
        <div className="meter-ticks" aria-hidden="true">
          {[1, 2, 3, 4, 5, 6].map(n => <span key={n} className={n <= count ? 'is-on' : ''}>{n}</span>)}
        </div>
        <p className="meter-hint">For example: enquiry replies, booking reminders, invoice chasing, CRM updates.</p>
        <div className="meter-toggles">
          <button type="button" aria-pressed={chatbot} onClick={() => setChatbot(v => !v)}>
            <span>AI website chatbot</span><small>+{money(CHATBOT)}</small>
          </button>
          <button type="button" aria-pressed={care} onClick={() => setCare(v => !v)}>
            <span>Monitoring and support</span><small>+{money(MONITORING)}/month</small>
          </button>
        </div>
      </div>
      <div className="meter-result" aria-live="polite">
        <span className="meter-kicker">Estimated starting price</span>
        <p className="meter-price"><small>From</small>{setupText}</p>
        <p className="meter-sub">
          one-off set-up{care && <> · then <b>{money(MONITORING)}/month</b></>}
        </p>
        <Link className="button button-primary button-block" to="/contact?service=ai-automation">Get this quoted <Arrow /></Link>
        <p className="meter-note">
          Starting prices. Your final price is fixed in a written quote. Platform and AI usage fees are paid directly to the providers.
        </p>
      </div>
    </div>
  )
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function AuditForm() {
  const [data, setData] = useState({ name: '', email: '', url: '', improve: '', company_site: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const change = (e) => {
    const { name, value } = e.target
    setData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: undefined }))
  }

  const submit = async (e) => {
    e.preventDefault()
    const found = {}
    if (data.name.trim().length < 2) found.name = 'Please enter your name.'
    if (!EMAIL_RE.test(data.email.trim())) found.email = 'Please enter a valid email address.'
    setErrors(found)
    if (Object.keys(found).length) {
      document.getElementById(`home-${Object.keys(found)[0]}`)?.focus()
      return
    }
    if (data.company_site) { // honeypot: real visitors never fill this
      setStatus('sent')
      return
    }
    setStatus('sending')
    try {
      await sendEnquiry({
        name: data.name.trim(),
        email: data.email.trim(),
        phone: '',
        company: data.url.trim(),
        service: 'AI Solutions & Business Automation',
        package: 'Free automation audit',
        budget: '',
        message: [
          'Free automation audit request (home page).',
          data.improve.trim() ? `Wants to improve: ${data.improve.trim()}` : 'Did not say what they want to improve.',
        ].join('\n'),
      })
      trackAuditConversion()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div className="close-form is-done" role="status">
        <span className="done-icon"><CheckIcon /></span>
        <h3>Thank you, {data.name.split(' ')[0] || 'we’ve got it'}.</h3>
        <p>We’ll email <strong>{data.email}</strong> within {site.quoteTurnaround} to arrange your free 20-minute audit.</p>
      </div>
    )
  }

  const field = (name) => ({
    id: `home-${name}`,
    name,
    value: data[name],
    onChange: change,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `home-${name}-error` : undefined,
  })
  const error = (name) => errors[name] && <p className="field-error" id={`home-${name}-error`}>{errors[name]}</p>

  return (
    <form className="close-form" onSubmit={submit} noValidate>
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="home-name">Name</label>
          <input type="text" autoComplete="name" {...field('name')} />
          {error('name')}
        </div>
        <div className="form-group">
          <label htmlFor="home-email">Work email</label>
          <input type="email" autoComplete="email" {...field('email')} />
          {error('email')}
        </div>
      </div>
      <div className="form-group">
        <label htmlFor="home-url">Business website <small>(optional)</small></label>
        <input type="text" autoComplete="url" inputMode="url" {...field('url')} />
      </div>
      <div className="form-group">
        <label htmlFor="home-improve">What would you like to improve?</label>
        <textarea rows={3} placeholder="e.g. we lose enquiries that come in after hours" {...field('improve')} />
      </div>
      <div className="hp-field" aria-hidden="true">
        <label htmlFor="home-company-site">Leave this field empty</label>
        <input type="text" id="home-company-site" name="company_site" tabIndex={-1} autoComplete="off" value={data.company_site} onChange={change} />
      </div>
      <button type="submit" className="button button-primary button-lg button-block" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : <>Request my free audit <Arrow /></>}
      </button>
      {status === 'error' && (
        <p className="form-status is-error" role="alert">
          Sorry, that didn’t send. Please try again or email <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      )}
      <p className="form-privacy">Free and no obligation. <Link to="/privacy">Privacy policy</Link></p>
    </form>
  )
}

function HomePage() {
  usePageTitle(null, 'AI automation, websites and connected systems for UK small businesses. Enquiry assistants, online booking and workflows, with clear prices and a free audit.')

  return (
    <div className="home">
      {/* Intro: a ring counts in, then folds away into the logo. CSS only. */}
      <div className="boot" aria-hidden="true">
        <div className="boot-ring">
          <svg viewBox="0 0 100 100">
            <circle className="boot-track" cx="50" cy="50" r="44" />
            <circle className="boot-arc" cx="50" cy="50" r="44" pathLength="100" />
          </svg>
          <span className="boot-count" />
        </div>
      </div>

      <LightStream />

      {/* ─── HERO ─── */}
      <section className="hero">
        <div className="shell hero-grid">
          <div className="hero-content">
            <span className="hero-kicker" data-reveal>Smarter systems. More time.</span>
            <h1 data-reveal style={{ '--d': '80ms' }}>
              <span>Less admin.</span>
              <em>More business.</em>
            </h1>
            <p className="hero-copy" data-reveal style={{ '--d': '160ms' }}>
              AI automation, websites and connected systems for UK small businesses.
              We set up the workflows that answer, book, remind and follow up, so you don’t have to.
            </p>
            <div className="hero-actions" data-reveal style={{ '--d': '240ms' }}>
              <Link className="button button-primary button-lg" to="/business-automation">Book a free audit <Arrow /></Link>
              <a className="hero-link" href="#solutions">Explore solutions <Arrow /></a>
            </div>
            <ul className="hero-trust" data-reveal style={{ '--d': '320ms' }}>
              <li><CheckIcon />Clear scope</li>
              <li><CheckIcon />You own your systems</li>
              <li><CheckIcon />Ongoing support</li>
            </ul>
          </div>
          <div className="hero-stage" data-reveal style={{ '--d': '200ms' }}>
            <span className="hero-glow" aria-hidden="true" />
            <TiltGlass>
              <LiveFlow />
            </TiltGlass>
          </div>
        </div>
        <ul className="shell assure" data-reveal>
          {assurances.map(a => (
            <li key={a.title}>
              <span className="assure-icon"><FlowIcon name={a.icon} /></span>
              <span><strong>{a.title}</strong><small>{a.text}</small></span>
            </li>
          ))}
        </ul>
      </section>

      {/* ─── SOLUTIONS ─── */}
      <section className="section shell" id="solutions">
        <div className="home-head" data-reveal>
          <span className="tag">Solutions</span>
          <h2>Start with your biggest bottleneck.</h2>
          <p>Practical, focused solutions that remove admin, win more business and keep things running smoothly.</p>
        </div>
        <div className="solution-grid">
          {solutions.map((s, i) => (
            <Link className="solution" to={s.to} key={s.title} data-reveal style={{ '--d': `${i * 90}ms` }}>
              <span className="solution-icon"><FlowIcon name={s.icon} /></span>
              <span className="solution-no">0{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <ul>
                {s.points.map(p => <li key={p}>{p}</li>)}
              </ul>
              <span className="solution-link">Explore solution <Arrow /></span>
            </Link>
          ))}
        </div>
      </section>

      {/* ─── PLATE: opens out of the logo, folds back as you scroll on ─── */}
      <section className="plate-section">
        <FoldPlate className="shell">
          <div className="plate-logo" aria-hidden="true"><Logo size={72} /></div>
          <div className="plate">
            <div className="plate-head">
              <h2>One enquiry. A connected business.</h2>
              <span className="tag is-solid">Illustrative use case</span>
            </div>
            <ol className="plate-steps">
              {journey.map((j, i) => (
                <li key={j.title} style={{ '--i': i }}>
                  <span className="plate-icon"><FlowIcon name={j.icon} /></span>
                  <h3>{j.title}</h3>
                  <p>{j.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </FoldPlate>
      </section>

      {/* ─── A TUESDAY ─── */}
      <section className="section shell tuesday">
        <div className="home-head is-left" data-reveal>
          <span className="tag">A day, automated</span>
          <h2>A Tuesday, handled.</h2>
          <p>
            This is the kind of day your automations can take off your hands: enquiries answered, bookings made
            and reminders sent, with a person brought in only when one is needed.
          </p>
          <Link className="hero-link" to="/business-automation">See what we automate <Arrow /></Link>
        </div>
        <div className="dash" data-reveal style={{ '--d': '120ms' }}>
          <div className="dash-bar">
            <strong>Tuesday</strong>
            <span>Example day · illustrative, not client data</span>
          </div>
          <dl className="dash-stats">
            {tuesdayStats.map(s => (
              <div key={s.label}><dd>{s.value}</dd><dt>{s.label}</dt></div>
            ))}
          </dl>
          <ol className="dash-log">
            {tuesdayLog.map((l, i) => (
              <li key={l.time} className={l.warn ? 'is-warn' : ''} data-reveal style={{ '--d': `${200 + i * 70}ms` }}>
                <time>{l.time}</time>
                <span>{l.text}</span>
                <em>{l.tag}</em>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ─── PORTFOLIO (only once real projects exist) ─── */}
      {projects.length > 0 && (
        <section className="section shell">
          <div className="home-head" data-reveal>
            <span className="tag">Work</span>
            <h2>Recent projects.</h2>
          </div>
          <div className="project-grid">
            {projects.slice(0, 3).map(p => <ProjectCard key={p.id} project={p} />)}
          </div>
        </section>
      )}

      {/* ─── HOW IT WORKS ─── */}
      <section className="section shell" id="how-it-works">
        <div className="home-head" data-reveal>
          <span className="tag">How it works</span>
          <h2>A clear plan, from day one.</h2>
          <p>A simple, transparent process to get you up and running.</p>
        </div>
        <ol className="steps">
          {processSteps.map((p, i) => (
            <li key={p.title} data-reveal style={{ '--d': `${i * 90}ms` }}>
              <span className="steps-no">0{i + 1}</span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ─── PRICING METER ─── */}
      <section className="section shell" id="pricing">
        <div className="home-head" data-reveal>
          <span className="tag">Pricing</span>
          <h2>Start small. Build as you grow.</h2>
          <p>Drag the meter to see a starting price for your automation. Websites and other services are on the pricing page.</p>
        </div>
        <PriceMeter />
        <p className="meter-more" data-reveal>
          <Link className="hero-link" to="/pricing">See all packages and prices <Arrow /></Link>
        </p>
      </section>

      {/* ─── WHY ZOTPOT ─── */}
      <section className="section shell">
        <div className="home-head" data-reveal>
          <span className="tag">Why ZotPot</span>
          <h2>Your systems. Your control.</h2>
          <p>Practical, transparent ways of working, so you get long-term value and never a black box.</p>
        </div>
        <ul className="why-grid">
          {commitments.map((c, i) => (
            <li key={c.title} data-reveal style={{ '--d': `${(i % 3) * 80}ms` }}>
              <CheckIcon />
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* ─── TESTIMONIALS (only once real ones exist) ─── */}
      {site.testimonials.length > 0 && (
        <section className="section shell">
          <div className="home-head" data-reveal>
            <span className="tag">Clients</span>
            <h2>What our clients say.</h2>
          </div>
          <div className="testimonial-grid">
            {site.testimonials.map(t => (
              <figure className="testimonial-card" key={t.name}>
                <blockquote>“{t.quote}”</blockquote>
                <figcaption><strong>{t.name}</strong><span>{t.role}</span></figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* ─── FAQ ─── */}
      <section className="section shell faq-section">
        <div className="home-head is-left" data-reveal>
          <span className="tag">FAQ</span>
          <h2>Frequently asked questions.</h2>
          <p>Straight answers to common questions about how we work.</p>
        </div>
        <div data-reveal style={{ '--d': '100ms' }}>
          <FaqList faqs={homeFaqs} />
        </div>
      </section>

      {/* ─── CLOSE ─── */}
      <section className="close" id="audit">
        <div className="shell close-grid">
          <div data-reveal>
            <h2>What is slowing your <em>business down?</em></h2>
            <p>Tell us about the task you would love to stop doing. We’ll show you how to automate it in a free 20-minute audit.</p>
            <ul className="hero-trust">
              <li><CheckIcon />No obligation</li>
              <li><CheckIcon />Reply within {site.quoteTurnaround}</li>
            </ul>
          </div>
          <div data-reveal style={{ '--d': '120ms' }}>
            <AuditForm />
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage
