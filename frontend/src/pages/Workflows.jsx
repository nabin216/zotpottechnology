import { useState } from 'react'
import { CtaBand, WorkflowCard } from '../components/Blocks'
import { usePageTitle } from '../components/usePageTitle'
import { teams, workflows } from '../data/workflows'

function WorkflowsPage() {
  usePageTitle('Workflow ideas', 'Example automations for customer care, sales and ads, finance, HR, operations and IT security. See what starts each one, what happens next and where a person stays in charge.')
  const [team, setTeam] = useState('All')
  const shown = team === 'All' ? workflows : workflows.filter(w => w.team === team)

  return (
    <>
      <section className="page-hero">
        <div className="shell">
          <h1>Workflow ideas you can put to work</h1>
          <p className="page-hero-copy">
            Each example shows what starts it, what happens next and where a person stays in charge.
            They are starting points, and we shape each one around your tools and rules.
          </p>
          <div className="team-filter" role="group" aria-label="Filter by team">
            {['All', ...teams].map(t => (
              <button key={t} type="button" className="interest-chip" aria-pressed={t === team} onClick={() => setTeam(t)}>{t}</button>
            ))}
          </div>
          <p className="sr-only" role="status">{shown.length} workflows shown</p>
        </div>
      </section>
      <section className="section shell">
        <h2 className="sr-only">Example workflows</h2>
        <div className="recipe-grid">
          {shown.map(w => <WorkflowCard key={w.id} workflow={w} />)}
        </div>
      </section>
      <CtaBand title="Don’t see your task here?" text="If someone does it the same way every week, it can probably be automated. Ask us in a free audit." />
    </>
  )
}

export default WorkflowsPage
