import { Link } from 'react-router-dom'
import { CategoryIcon, CheckIcon } from '../components/ServiceIcons'
import { CtaBand, PricingNote } from '../components/Blocks'
import Photo from '../components/Photo'
import { usePageTitle } from '../components/usePageTitle'
import { businessLines, categoriesIn, startingPackage } from '../data/services'
import { formatPrice } from '../data/currency'

function ServicesPage() {
  usePageTitle('Services', 'Workflow automation, AI agents, system integrations, agentic security and managed support for small businesses and large companies.')

  return (
    <>
      <section className="page-hero">
        <div className="shell">
          <span className="kicker">Our services</span>
          <h1>Automate it, connect it, keep it safe</h1>
          <p className="page-hero-copy">
            Choose a service to see what's included, what isn't, and starting prices.
            Not sure which you need? <Link to="/business-automation#audit">Book a free audit</Link> and we'll find your best first step.
          </p>
          <nav className="line-chips" aria-label="Jump to a business line">
            {businessLines.map((line, i) => (
              <a key={line.id} href={`#${line.id}`}>
                <span>{String(i + 1).padStart(2, '0')}</span>{line.name}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {businessLines.map((line, i) => (
        <section className={`section ${i % 2 ? 'section-tint' : ''}`} id={line.id} key={line.id}>
          <div className="shell">
            <div className="line-head line-head-lg">
              <span className="line-number">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h2>{line.name}</h2>
                <p>{line.desc}</p>
              </div>
              <Photo name={line.photo} alt={line.photoAlt} sizes="(max-width: 680px) 100vw, 360px" />
            </div>
            <div className="services-list">
              {categoriesIn(line).map(c => {
                const start = startingPackage(c)
                return (
                  <article className="service-row" id={c.id} key={c.id}>
                    <div className="service-row-head">
                      <CategoryIcon id={c.id} color={c.color} size={56} />
                      <div>
                        <h3>{c.name}</h3>
                        <p className="service-row-tagline">{c.tagline}</p>
                      </div>
                    </div>
                    <div className="service-row-body">
                      <p>{c.summary}</p>
                      <ul className="check-list two-col" style={{ '--cat': c.color }}>
                        {c.offerings.map(o => <li key={o}><CheckIcon />{o}</li>)}
                        {c.offerings.length > 4 && (
                          <li className="more-offerings">
                            <Link to={`/services/${c.id}`}>+ {c.offerings.length - 4} more services</Link>
                          </li>
                        )}
                      </ul>
                    </div>
                    <div className="service-row-aside">
                      {start && (
                        <div className="from-price">
                          <small>Starting from</small>
                          <strong>{formatPrice(start.price)}<span>{start.unit}</span></strong>
                        </div>
                      )}
                      <Link className="button button-primary button-block" to={`/services/${c.id}`}>Packages &amp; details</Link>
                      <Link className="button button-outline button-block" to={`/contact?service=${c.id}`}>Get a quote</Link>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>
      ))}

      <section className="shell services-note">
        <PricingNote />
      </section>

      <CtaBand title="Not sure where to start?" text="Tell us what you want to achieve and we'll recommend the right first step, for free." />
    </>
  )
}

export default ServicesPage
