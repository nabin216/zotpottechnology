import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Arrow, CheckIcon } from '../components/ServiceIcons'
import { CompanyPlans, FaqList, ProjectCard } from '../components/Blocks'
import Logo from '../components/Logo'
import { ControlViews, StartingPoints, TaskBox, TeamWorkflows, ToolWall } from '../components/Showcase'
import Photo from '../components/Photo'
import EnquiryFallback from '../components/EnquiryFallback'
import { usePageTitle } from '../components/usePageTitle'
import { FlowIcon } from '../components/Visuals'
import { FoldPlate, LightStream } from '../components/Motion'
import { getCategory } from '../data/services'
import { projects } from '../data/portfolio'
import { workflows } from '../data/workflows'
import { site } from '../data/site'
import { convert, currentCurrency, money } from '../data/currency'
import { sendEnquiry } from '../data/enquiries'
import { trackAuditConversion } from '../data/tracking'
import { commitments, generalFaqs, processSteps } from '../data/company'

const assurances = [
  { icon: 'doc', title: 'Fixed written quotes', text: 'Know the price before we begin.' },
  { icon: 'shield', title: 'Security built in', text: 'Limited access, approvals and logs.' },
  { icon: 'headset', title: 'Looked after', text: 'Monitoring and support once it is live.' },
]

// Example notifications on the hero photo. Illustrative, not client data.
const heroNotes = [
  { icon: 'message', title: 'Enquiry answered', text: 'WhatsApp · replied in seconds' },
  { icon: 'calendar', title: 'Booking confirmed', text: 'Tuesday 10:30 · reminder set' },
  { icon: 'check', title: 'Waiting for your OK', text: 'Refund request · needs a person' },
]

const guardrails = [
  { icon: 'key', title: 'Only the access it needs', text: 'A booking agent can see the calendar. It cannot open your accounts.' },
  { icon: 'users', title: 'A person for big decisions', text: 'Payments, refunds and deletions wait for someone to approve.' },
  { icon: 'list', title: 'A record of every action', text: 'See what each agent did, when and why.' },
  { icon: 'power', title: 'An off switch', text: 'Pause any agent straight away. Your work carries on by hand.' },
]

const homeFaqs = [
  {
    q: 'What can you automate?',
    a: 'Most repeatable admin: answering enquiries, taking bookings, following up leads, chasing invoices, reading documents, onboarding staff and producing reports. In a free audit we show you three tasks worth automating in your business.',
  },
  {
    q: 'Do we need to change the tools we use?',
    a: 'Usually not. We connect the website, CRM, accounts and email you already have. If one of them is holding you back, we tell you and explain the options.',
  },
  {
    q: 'Is it safe to let AI into our systems?',
    a: 'It can be, with limits. Each agent gets only the access it needs, sensitive actions wait for a person, activity is logged and we test for misuse before launch. No AI is completely risk-free, so we design for what happens if something goes wrong.',
  },
  ...generalFaqs.filter(f => /cost|long|larger/i.test(f.q)).slice(0, 3),
  {
    q: 'What does the free audit include?',
    a: 'A 20-minute call to look at how enquiries, bookings and admin work today, three tasks we could automate, a rough idea of the hours saved, and a fixed price if you want us to build it. No obligation.',
  },
]

// Starting prices for the meter come from the service packages, so
// they always match the pricing page.
const workflowPrices = getCategory('workflow-automation')
const priceOf = (list, name, fallback) => list.find(i => i.name === name)?.price ?? fallback
const WORKFLOW = priceOf(workflowPrices.packages, 'Single Workflow', 349)
const EXTRA_WORKFLOW = priceOf(workflowPrices.addons, 'Additional workflow', 199)
const CHATBOT = priceOf(getCategory('ai-agents').packages, 'AI Website Chatbot', 599)
const MONITORING = priceOf(getCategory('managed-automation').packages, 'Care', 79)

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
        <Link className="button button-primary button-block" to="/contact?service=workflow-automation">Get this quoted <Arrow /></Link>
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
  const [unsent, setUnsent] = useState(null) // the enquiry, if saving it failed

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
    const enquiry = {
      name: data.name.trim(),
      email: data.email.trim(),
      phone: '',
      company: data.url.trim(),
      service: 'Workflow Automation',
      package: 'Free automation audit',
      budget: '',
      message: [
        'Free automation audit request (home page).',
        data.improve.trim() ? `Wants to improve: ${data.improve.trim()}` : 'Did not say what they want to improve.',
      ].join('\n'),
    }
    try {
      await sendEnquiry(enquiry)
      trackAuditConversion()
      setStatus('sent')
    } catch {
      setUnsent(enquiry)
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
      {status === 'error' && <EnquiryFallback enquiry={unsent} />}
      <p className="form-privacy">Free and no obligation. <Link to="/privacy">Privacy policy</Link></p>
    </form>
  )
}

function HomePage() {
  usePageTitle(null, 'AI workflows and agents for small businesses and large companies, with security built in. Clear starting prices and a free automation audit.')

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
            <span className="hero-kicker" data-reveal>AI automation, done safely</span>
            <h1 data-reveal style={{ '--d': '80ms' }}>
              <span>Less admin.</span>
              <em>More business.</em>
            </h1>
            <p className="hero-copy" data-reveal style={{ '--d': '160ms' }}>
              We build AI workflows and agents that answer customers, follow up leads, chase invoices
              and move data between your tools. Your team gets its time back and stays in charge.
            </p>
            <div data-reveal style={{ '--d': '240ms' }}><TaskBox /></div>
            <ul className="hero-trust" data-reveal style={{ '--d': '320ms' }}>
              <li><CheckIcon />Clear prices</li>
              <li><CheckIcon />You own every workflow</li>
              <li><CheckIcon />No technical skills needed</li>
            </ul>
          </div>
          <div className="hero-stage" data-reveal style={{ '--d': '200ms' }}>
            <span className="hero-glow" aria-hidden="true" />
            <div className="hero-photo">
              <Photo name="counter" eager sizes="(max-width: 900px) 100vw, 620px" alt="A smiling business owner serving a customer at the counter" />
              <ul className="hero-notes" aria-label="Example automation updates">
                {heroNotes.map((n, i) => (
                  <li key={n.title} style={{ '--i': i }}>
                    <span className="note-icon"><FlowIcon name={n.icon} /></span>
                    <span><strong>{n.title}</strong><small>{n.text}</small></span>
                  </li>
                ))}
              </ul>
            </div>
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

      {/* ─── COMPANY SIZE ─── */}
      <section className="section shell" id="solutions">
        <div className="home-head" data-reveal>
          <h2>From corner shop to head office.</h2>
          <p>The jobs change with the size of the company. The idea does not: let software do the repeating, and let people do the rest.</p>
        </div>
        <CompanyPlans />
      </section>

      {/* ─── WORKFLOWS BY TEAM ─── */}
      <section className="section shell" id="ideas">
        <div className="home-head" data-reveal>
          <h2>Every team has a job it would love to hand over.</h2>
          <p>Choose a team to see an example. The amber step is where a person takes over.</p>
        </div>
        <div data-reveal><TeamWorkflows /></div>
        <p className="meter-more" data-reveal>
          <Link className="hero-link" to="/workflows">See all {workflows.length} workflow ideas <Arrow /></Link>
        </p>
      </section>

      {/* ─── TOOLS ─── */}
      <section className="section shell" id="tools">
        <div className="home-head" data-reveal>
          <h2>Works with what you already use.</h2>
          <p>We connect your email, accounts, CRM, calendar and AI tools, so nobody has to copy between them.</p>
        </div>
        <div data-reveal><ToolWall /></div>
        <p className="meter-more" data-reveal>
          <Link className="hero-link" to="/integrations">Find your tools <Arrow /></Link>
        </p>
      </section>

      {/* ─── STAYING IN CONTROL ─── */}
      <section className="section shell" id="control">
        <div className="home-head is-left" data-reveal>
          <h2>Automatic, but never a mystery.</h2>
          <p>You can see what happened, decide what matters and trust that problems will not stay hidden.</p>
        </div>
        <div data-reveal><ControlViews /></div>
      </section>

      {/* ─── SECURITY PLATE: opens out of the logo, folds back as you scroll on ─── */}
      <section className="plate-section" id="security">
        <FoldPlate className="shell">
          <div className="plate-logo" aria-hidden="true"><Logo size={72} /></div>
          <div className="plate">
            <div className="plate-head">
              <h2>Give AI a job, not the keys.</h2>
              <Link className="button button-outline" to="/security">How we secure agents <Arrow /></Link>
            </div>
            <ul className="plate-steps">
              {guardrails.map((g, i) => (
                <li key={g.title} style={{ '--i': i }}>
                  <span className="plate-icon"><FlowIcon name={g.icon} /></span>
                  <h3>{g.title}</h3>
                  <p>{g.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </FoldPlate>
      </section>

      {/* ─── STARTING POINTS ─── */}
      <section className="section shell section-top-0">
        <div className="home-head" data-reveal>
          <h2>Where are you today?</h2>
        </div>
        <div data-reveal><StartingPoints /></div>
      </section>

      {/* ─── PORTFOLIO (only once real projects exist) ─── */}
      {projects.length > 0 && (
        <section className="section shell">
          <div className="home-head" data-reveal>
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
          <h2>From first call to first workflow.</h2>
          <p>You do not need to know what to automate, or how. That is what the audit is for.</p>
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
          <h2>Start small. Build as you grow.</h2>
          <p>Drag the meter to see a starting price for your automation. AI agents, security and larger projects are on the pricing page.</p>
        </div>
        <PriceMeter />
        <p className="meter-more" data-reveal>
          <Link className="hero-link" to="/pricing">See all packages and prices <Arrow /></Link>
        </p>
      </section>

      {/* ─── WHY ZOTPOT ─── */}
      <section className="section shell">
        <div className="home-head" data-reveal>
          <h2>Your systems. Your control.</h2>
          <p>How we work with every client, whatever the size of the project.</p>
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
