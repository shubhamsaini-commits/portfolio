export function Signature() {
  return (
    <svg className="signature" fill="none" viewBox="0 0 162 55" aria-hidden="true">
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.9">
        <path d="M31 17c18-17-2-12-15-2C3 25 21 24 30 27c16 6-4 14-18 15-15 1-9-6 10-9 18-3 27-14 30-22 4-12-7-4-11 10l-5 16c4-9 15-19 13-11-5 16 4 7 10-3-8 20 5 8 10-1-6 21 11 7 17-9 5-14-6-6-9 10l-2 10c6-12 17-16 11-5-6 9-11 3-3 2 10-1 18-18 17-22-2-9-12 22-12 24 2-4 13-19 11-9-3 17 7 3 12 0 5-4 7-4 7-2-5-5-17 10-12 10 3 1 9-6 12-10-7 19 6 4 10-3l-3 12c3-5 12-18 9-8l-1 6c3-6 11-15 9-6-3 12 6 4 8 1" />
        <path d="M40 47q41-11 97-11-23 0-51 6" strokeWidth="1.8" />
      </g>
      <circle cx="155" cy="26" r="3.2" fill="var(--orange)" />
    </svg>
  )
}

export function Underline() {
  return (
    <svg viewBox="0 0 260 28" className="underline" aria-hidden="true" preserveAspectRatio="none">
      <path d="M3 19C37 8 134-1 244 6c13 1 10 4 6 5C176 5 81 11 5 23c-4 0-6-2-2-4Z" />
      <path d="M30 25Q139 5 257 13c2 1 2 2-1 2C178 13 106 17 32 27Z" />
    </svg>
  )
}

export function LoopArrow() {
  return (
    <svg className="loop-arrow" viewBox="0 0 171 81" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 49C38 83 96 82 91 45 88 19 58 22 65 45 76 76 132 53 162 7" />
        <path d="M139 14q14-3 25-10l-1 25" />
      </g>
    </svg>
  )
}

export function Rays() {
  return (
    <svg className="rays" viewBox="0 0 73 74" fill="none" aria-hidden="true">
      <path d="M9 40Q10 24 19 4M29 49 57 18M40 65q13-6 27-8" stroke="currentColor" strokeWidth="5.5" strokeLinecap="round" />
    </svg>
  )
}

export function PaperPlane() {
  return (
    <svg className="paper-plane" viewBox="0 0 450 318" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 275C137 310 270 165 193 143c-58-15-43 123 117-12" stroke="#fff8eb" strokeWidth="2.6" strokeDasharray="8 11" />
      <g stroke="#20201e" strokeWidth="3">
        <path d="M251 88 421 24 372 160 332 132 308 145 298 110Z" stroke="#fffefa" strokeWidth="9" />
        <path d="M251 88 421 24 372 160 332 132 308 145 298 110Z" fill="var(--orange)" />
        <path d="M298 110 421 24 315 120 308 145Z" fill="#ffd1b7" />
        <path d="M308 145 315 120 332 132Z" fill="#fffefa" />
      </g>
      <path d="M128 51q4 20 19 20-16 4-16 24-4-23-20-23 16-4 17-21m29-12 2 13m-7-6 13-1M364 235l3 19m-10-8 17-3" stroke="#fff8eb" strokeWidth="2.4" />
    </svg>
  )
}

export function Sticker() {
  return (
    <svg className="sticker" viewBox="-55 -55 110 110" aria-hidden="true">
      <circle r="51" fill="var(--orange)" stroke="#fffefa" strokeWidth="4" />
      <g fill="currentColor">
        <ellipse cx="-12" cy="-10" rx="3.7" ry="11.4" />
        <ellipse cx="12" cy="-10" rx="3.7" ry="11.4" />
      </g>
      <path d="M-28 9c8 28 48 28 56 0m-60 1 8-3m48 0 8 3" stroke="currentColor" fill="none" strokeWidth="4" strokeLinecap="round" />
    </svg>
  )
}

export function SocialMark({ name }) {
  const paths = {
    GitHub: 'M12 .5a11.7 11.7 0 0 0-3.7 22.8c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.4-1.3-1.7-1.3-1.7-1.1-.8.1-.8.1-.8 1.2.1 1.8 1.3 1.8 1.3 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-5.8 0-1.3.5-2.4 1.3-3.2-.2-.3-.6-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.6 11.6 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.7 1.7.3 2.9.1 3.2.8.8 1.3 1.9 1.3 3.2 0 4.5-2.8 5.5-5.5 5.8.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A11.7 11.7 0 0 0 12 .5',
    LinkedIn: 'M3 1h18q2 0 2 2v18q0 2-2 2H3q-2 0-2-2V3q0-2 2-2m1.3 8.2v10.5h3.3V9.2zm1.6-5.3a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 1 0 0-3.8m4 5.3v10.5h3.3v-5.2c0-2 .6-2.8 2-2.8s1.8.9 1.8 2.8v5.2h3.3v-6.1c0-3.1-1.1-4.7-3.9-4.7-1.6 0-2.8.9-3.3 1.9V9.2z',
    LeetCode: 'M13.5.4a1.4 1.4 0 0 1 2 2L13 5c1.5 0 2.9.6 4.2 1.8l2.4 2.4a1.4 1.4 0 0 1-2 2l-2.4-2.4a3.7 3.7 0 0 0-5.2 0l-4 4a3.6 3.6 0 0 0 0 5.1l2.3 2.3c1.4 1.3 3.7 1.3 5.1-.1l2.4-2.4a1.4 1.4 0 0 1 2 2l-2.5 2.4a6.5 6.5 0 0 1-9 .1L4 19.9a6.4 6.4 0 0 1 0-9.1zM11 13h10a1.4 1.4 0 0 1 0 2.8H11a1.4 1.4 0 1 1 0-2.8',
  }
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" fillRule="evenodd" aria-hidden="true"><path d={paths[name]} /></svg>
}
