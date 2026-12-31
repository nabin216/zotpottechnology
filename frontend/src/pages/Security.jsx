import { Link } from 'react-router-dom'
import { Arrow, CheckIcon } from '../components/ServiceIcons'
import { CtaBand, FaqList, PackageCard, PricingNote, SectionHeader, SwipeHint } from '../components/Blocks'
import Photo from '../components/Photo'
import { FlowIcon } from '../components/Visuals'
import { usePageTitle } from '../components/usePageTitle'
import { getCategory } from '../data/services'

const risks = [
  {
    icon: 'mail', title: 'Hidden instructions',
    risk: 'A message or web page tells your AI to ignore you and do something else. This is called prompt injection.',
    fix: 'Outside content is treated as untrusted. We test with hostile messages and limit what a fooled agent could do.',
  },
  {
    icon: 'key', title: 'Too much access',
    risk: 'An agent is given an admin login because it was quicker to set up.',
    fix: 'Each agent has its own account with only the permissions its job needs.',
  },
  {
    icon: 'send', title: 'Data going astray',
    risk: 'Customer details end up in the wrong reply, tool or AI account.',
    fix: 'We map where data goes, remove what is not needed and use providers with business data terms.',
  },
  {
    icon: 'refresh', title: 'Runaway actions',
    risk: 'One bad decision is repeated hundreds of times before anyone notices.',
    fix: 'Limits on volume and spend, alerts for unusual activity and an off switch.',
  },
]

// Example permission sheet for a customer service agent.
const permissions = [
  { action: 'Answer questions from your FAQs', level: 'auto' },
  { action: 'Book or move an appointment', level: 'auto' },
  { action: 'Look up a customer’s own order', level: 'auto' },
  { action: 'Offer a refund or discount', level: 'ask' },
  { action: 'Change customer contact details', level: 'ask' },
  { action: 'Export the customer list', level: 'never' },
  { action: 'Delete records or change permissions', level: 'never' },
]
const levels = { auto: 'Does it alone', ask: 'Asks a person', never: 'Not allowed' }

const promises = [
  'A written list of what each agent can see and do',
  'Keys kept in a secure store, never inside a prompt or spreadsheet',
  'Approval steps for payments, refunds and deletions',
  'Misuse tests before launch and after major changes',
  'Logs you can read, in accounts you own',
  'A plan for pausing an agent and working by hand',
]

function SecurityPage() {
  usePageTitle('AI & Agentic Security', 'How we keep AI agents and automations safe: limited access, human approval, activity logs and prompt-injection testing. Security reviews for agents built by us or anyone else.')
  const c = getCategory('agentic-security')

  return (
    <>
      <section className="page-hero">
        <div className="shell photo-hero">
          <div>
            <h1>AI agents need rules, just like new staff</h1>
            <p className="page-hero-copy">
              You would not give a new starter every password on day one. We treat AI agents the same way:
              a clear job, limited access, someone to ask and a record of what they did.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary button-lg" to="/contact?service=agentic-security">Book a security review <Arrow /></Link>
              <a className="button button-outline button-lg" href="#packages">See prices</a>
            </div>
          </div>
          <Photo name="security" eager alt="An engineer working on a laptop beside racks of servers" sizes="(max-width: 900px) 100vw, 520px" />
        </div>
      </section>

      <section className="section shell">
        <SectionHeader title="What can go wrong, and what we do about it" align="left" />
        <div className="risk-list">
          {risks.map(r => (
            <article className="risk" key={r.title}>
              <span className="recipe-icon"><FlowIcon name={r.icon} /></span>
              <h3>{r.title}</h3>
              <p>{r.risk}</p>
              <p className="risk-fix"><CheckIcon />{r.fix}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-tint">
        <div className="shell permission-section">
          <div>
            <h2>You decide what it may do alone</h2>
            <p>
              Before we build an agent, we agree a permission sheet with you in plain English. This example is for a
              customer service agent. The rules are enforced by the systems it connects to, not just written in its instructions.
            </p>
            <ul className="check-list">
              {promises.map(p => <li key={p}><CheckIcon />{p}</li>)}
            </ul>
          </div>
          <div className="permission-frame"><table className="permission-sheet">
            <caption>Example permission sheet</caption>
            <thead><tr><th scope="col">Action</th><th scope="col">Rule</th></tr></thead>
            <tbody>
              {permissions.map(p => (
                <tr key={p.action}>
                  <th scope="row">{p.action}</th>
                  <td><span className={`rule is-${p.level}`}>{levels[p.level]}</span></td>
                </tr>
              ))}
            </tbody>
          </table></div>
        </div>
      </section>

      <section className="section shell" id="packages" style={{ '--cat': c.color }}>
        <SectionHeader title="Already using AI? Have it checked." text="We review agents, chatbots and automations built by us, your team or another supplier." />
        <div className="package-grid">
          {c.packages.map(p => <PackageCard key={p.name} pkg={p} category={c} />)}
        </div>
        <SwipeHint />
        <PricingNote />
        <div className="center-link">
          <Link className="text-link" to="/services/agentic-security">Everything included in agentic security <Arrow /></Link>
        </div>
      </section>

      <section className="section shell faq-section section-top-0">
        <SectionHeader title="Security questions" align="left" />
        <FaqList faqs={[
          ...c.faqs,
          { q: 'Can you guarantee an AI agent is safe?', a: 'No, and be careful of anyone who does. AI can be fooled and can make mistakes. Good design limits what it can reach, keeps people on the important decisions and makes problems easy to spot and stop.' },
          { q: 'Does this make us compliant with GDPR or ISO 27001?', a: 'It supports that work, but it is not a certification or legal advice. We document data flows and controls in a way your data protection lead or auditor can use.' },
        ]} />
      </section>

      <CtaBand title="Want AI without the worry?" text="Tell us what you use today. We’ll point out the first things to fix in a free 20-minute call." />
    </>
  )
}

export default SecurityPage
