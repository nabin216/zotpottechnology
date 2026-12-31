export const Arrow = () => <span className="arrow" aria-hidden="true">→</span>

export function CheckIcon({ className = 'check-icon' }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="10" cy="10" r="10" fill="currentColor" opacity="0.14" />
      <path d="M6 10.5l2.5 2.5L14 7" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

// Line-art glyphs drawn on a 24×24 grid, one per service category.
const glyphs = {
  'workflow-automation': (
    <>
      <rect x="3" y="3.5" width="7" height="6" rx="1.8" />
      <rect x="14" y="14.5" width="7" height="6" rx="1.8" />
      <path d="M10 6.5h4.5a3 3 0 013 3v5M6.5 9.5v5a3 3 0 003 3H14" />
    </>
  ),
  'sales-marketing-automation': (
    <>
      <path d="M3 17l5.5-5.5 4 4L21 7" />
      <path d="M15 7h6v6" />
    </>
  ),
  'finance-document-automation': (
    <>
      <path d="M6 3h8l4.5 4.5V21H6z" />
      <path d="M14 3v4.5h4.5M9 12.5h6M9 16h4" />
    </>
  ),
  'ai-agents': (
    <>
      <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
      <path d="M18.5 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2z" />
    </>
  ),
  'integrations': (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <path d="M17.5 14v7M14 17.5h7" />
    </>
  ),
  'reporting-automation': (
    <>
      <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
    </>
  ),
  'agentic-security': (
    <>
      <path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.3-7.5 9.5-4.3-1.2-7.5-4.9-7.5-9.5V6L12 3z" />
      <circle cx="12" cy="10.5" r="2" />
      <path d="M12 12.5V16" />
    </>
  ),
  'cybersecurity': (
    <>
      <path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.3-7.5 9.5-4.3-1.2-7.5-4.9-7.5-9.5V6L12 3z" />
      <path d="M8.8 12.2l2.2 2.2 4.2-4.4" />
    </>
  ),
  'managed-automation': (
    <>
      <path d="M4 14v-2a8 8 0 0116 0v2" />
      <rect x="3" y="14" width="4" height="6" rx="1.5" />
      <rect x="17" y="14" width="4" height="6" rx="1.5" />
      <path d="M19 20c0 1-1.5 1.5-4 1.5" />
    </>
  ),
}

export function CategoryIcon({ id, color, size = 48 }) {
  return (
    <span
      className="cat-icon"
      style={{ '--cat': color, width: size, height: size }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        {glyphs[id]}
      </svg>
    </span>
  )
}
