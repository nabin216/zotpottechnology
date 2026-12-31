import { Link } from 'react-router-dom'
import { Arrow, CheckIcon } from '../components/ServiceIcons'
import { CtaBand, SectionHeader } from '../components/Blocks'
import Photo from '../components/Photo'
import { usePageTitle } from '../components/usePageTitle'
import { commitments } from '../data/company'
import { businessLines } from '../data/services'

const promises = [
  'A fixed, written quote before work begins',
  'Regular progress updates and a single point of contact',
  'Your workflows, agents and accounts in your name',
  'Honest advice, even when it means a smaller project',
]

const wontDo = [
  'Give an AI agent more access than its job needs',
  'Promise specific savings, sales or ad results',
  'Lock you into contracts or platforms you cannot leave',
  'Run any security testing without written permission',
]

function AboutPage() {
  usePageTitle('About us', 'ZotPot Automations builds AI workflows and agents for small businesses and large companies, with security built in from the start.')

  return (
    <>
      <section className="page-hero">
        <div className="shell photo-hero">
          <div>
            <h1>We automate the work nobody enjoys</h1>
            <p className="page-hero-copy">
              ZotPot Automations does one thing: we help companies hand their repetitive work to software, safely.
              That might be one workflow for a shop owner, or a programme of AI agents across several departments.
            </p>
            <p className="page-hero-copy">
              AI is moving quickly, and most companies are unsure where to begin. We explain it in plain language,
              start with something useful and keep people in charge.
            </p>
          </div>
          <Photo name="workshop" eager alt="A group planning ideas with sticky notes around a table" sizes="(max-width: 900px) 100vw, 520px" />
        </div>
      </section>

      <section className="section shell">
        <SectionHeader title="What we do" align="left" />
        <div className="line-summary">
          {businessLines.map(line => (
            <Link to={`/services#${line.id}`} key={line.id}>
              <strong>{line.name}</strong>
              <small>{line.desc}</small>
            </Link>
          ))}
        </div>
      </section>

      <section className="section shell section-top-0">
        <div className="promise-grid">
          <div className="promise-card">
            <h2>What we promise</h2>
            <ul className="check-list">
              {promises.map(p => <li key={p}><CheckIcon />{p}</li>)}
            </ul>
          </div>
          <div className="promise-card is-muted">
            <h2>What we will never do</h2>
            <ul className="cross-list">
              {wontDo.map(p => <li key={p}><span aria-hidden="true">✕</span>{p}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="section shell section-top-0">
        <SectionHeader title="How we work" />
        <div className="commit-grid">
          {commitments.map(c => (
            <div className="commit" key={c.title}>
              <span className="commit-icon"><CheckIcon /></span>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </div>
          ))}
        </div>
        <div className="center-link">
          <Link className="text-link" to="/workflows">See what you could automate <Arrow /></Link>
        </div>
      </section>

      <CtaBand />
    </>
  )
}

export default AboutPage
