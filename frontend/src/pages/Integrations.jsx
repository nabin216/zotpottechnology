import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Arrow } from '../components/ServiceIcons'
import { CtaBand } from '../components/Blocks'
import { FlowIcon } from '../components/Visuals'
import { usePageTitle } from '../components/usePageTitle'
import { integrationGroups, toolNames } from '../data/integrations'

function IntegrationsPage() {
  usePageTitle('Integrations', 'Connect the tools you already use: WhatsApp, Microsoft 365, Google Workspace, HubSpot, Xero, Shopify, Slack, AI models and more. If it has an API, we can usually automate it.')
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()
  const groups = integrationGroups
    .map(g => ({ ...g, tools: g.name.toLowerCase().includes(q) ? g.tools : g.tools.filter(t => t.toLowerCase().includes(q)) }))
    .filter(g => g.tools.length > 0)

  return (
    <>
      <section className="page-hero">
        <div className="shell">
          <h1>Keep your tools. Lose the copying.</h1>
          <p className="page-hero-copy">
            We connect the software you already pay for, so information moves by itself. These {toolNames.length} are common
            choices. If yours has an API, a webhook or even a file export, we can usually connect it too.
          </p>
          <div className="tool-search form-group">
            <label htmlFor="tool-search">Find a tool</label>
            <input id="tool-search" type="search" autoComplete="off" placeholder="e.g. Xero" value={query} onChange={e => setQuery(e.target.value)} />
          </div>
        </div>
      </section>
      <section className="section shell">
        <h2 className="sr-only">Tools by type</h2>
        <div className="tool-groups" aria-live="polite">
          {groups.map(g => (
            <article key={g.name}>
              <span className="recipe-icon"><FlowIcon name={g.icon} /></span>
              <h3>{g.name}</h3>
              <p>{g.use}</p>
              <ul>{g.tools.map(t => <li key={t}>{t}</li>)}</ul>
            </article>
          ))}
          {groups.length === 0 && (
            <p className="tool-none">
              “{query.trim()}” isn’t on this list, but it may still connect.{' '}
              <Link className="text-link" to="/contact" state={{ task: `Can you connect ${query.trim()} to our other tools?` }}>Ask us about it <Arrow /></Link>
            </p>
          )}
        </div>
        <p className="tool-note">
          Product names belong to their owners. Listing them does not mean they are our partners or endorse us.
          What can be automated depends on your plan with each provider, and we check this before quoting.
        </p>
      </section>
      <CtaBand title="Two tools that should talk to each other?" text="Tell us which ones. We’ll say what’s possible and what it would cost, in a free audit." />
    </>
  )
}

export default IntegrationsPage
