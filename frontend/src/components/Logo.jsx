// ZotPot mark: a geometric "Z" with a "pixel" accent, dark on lime.
// Keep in sync with public/favicon.svg.
function Logo({ size = 32 }) {
  return (
    <svg
      className="logo-mark"
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
    >
      <rect width="32" height="32" rx="8" fill="#c8ff3e" />
      <path d="M8.5 8h15v3.6L13.3 20.4h6.2V24h-11v-3.6L18.7 11.6H8.5z" fill="#0a0c07" />
      <rect x="20.9" y="20.4" width="3.6" height="3.6" rx="1" fill="#0a0c07" />
    </svg>
  )
}

export default Logo
