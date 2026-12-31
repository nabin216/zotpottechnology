import { site } from '../data/site'

// Shown when a form could not be saved. Carries the visitor's own answers into
// WhatsApp or their email app, so an outage never loses an enquiry.
function EnquiryFallback({ enquiry }) {
  const text = [
    `${enquiry.message}\n`,
    enquiry.package && `Interested in: ${enquiry.package}`,
    enquiry.budget && `Budget: ${enquiry.budget}`,
    `Name: ${enquiry.name}`,
    `Email: ${enquiry.email}`,
    enquiry.phone && `Phone: ${enquiry.phone}`,
    enquiry.company && `Business: ${enquiry.company}`,
  ].filter(Boolean).join('\n')
  const subject = `Website enquiry from ${enquiry.name}`

  return (
    <div className="form-fallback" role="alert">
      <p><strong>Our form isn’t working right now.</strong> Your answers are still here. Send them another way:</p>
      <div>
        {site.whatsapp && (
          <a className="button button-primary" href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener noreferrer">
            Send by WhatsApp
          </a>
        )}
        <a className="button button-outline" href={`mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`}>
          Send by email
        </a>
      </div>
      <p>Or write to <a href={`mailto:${site.email}`}>{site.email}</a>{site.phone && <> or call {site.phone}</>}.</p>
    </div>
  )
}

export default EnquiryFallback
