import { useId } from 'react'

const ink = '#222421'
const orange = '#ff592f'

function DraftingGrid({ warm }) {
  const grid = useId()
  const rule = warm ? '#a86742' : '#35619f'
  return (
    <>
      <defs>
        <pattern id={grid} width="54" height="54" y="5" patternUnits="userSpaceOnUse">
          <path d="M0 18H54 M0 36H54 M18 0V54 M36 0V54" stroke={rule} strokeOpacity=".08" />
          <path d="M0 54V0H54" fill="none" stroke={rule} strokeOpacity=".23" />
        </pattern>
      </defs>
      <rect width="540" height="280" fill={warm ? '#ffe8d7' : '#e2edfc'} />
      <rect width="540" height="280" fill={`url(#${grid})`} />
      <path
        d="M21 32h12m-6 -6v12 M507 32h12m-6 -6v12 M21 248h12m-6 -6v12 M507 248h12m-6 -6v12"
        stroke={rule} strokeOpacity=".68" strokeWidth="1.2"
      />
    </>
  )
}

function Specification({ offset, paper }) {
  return (
    <g transform={`translate(0 ${offset})`} stroke={ink} strokeLinejoin="round">
      <path d="M129 97 258 24 405 92 276 165Z" transform="translate(2 11)" fill="#583b24" opacity=".13" stroke="none" />
      <path d="M129 97v5l147 68 129-73v-5L276 165Z" fill="#ebc8a7" strokeWidth="1.5" />
      <path d="M276 165v5" strokeWidth="1.5" />
      <g transform="matrix(1 .46 -.74 .42 258 24)">
        <path d="M0 0H124L147 23V174H0Z" fill={paper} strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        <path d="M124 0V23H147" fill="#f1d4b5" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        <text x="14" y="31" fontFamily="monospace" fontSize="21" fontWeight="bold" fill={ink} stroke="none">SPEC</text>
        <path d="M15 41H132 M15 52H92 M97 52H119 M15 61H73 M78 61H105" strokeWidth="2.5" />
        <path d="M11 83H135V101H11Z M12 119H135V137H12Z" fill={orange} fillOpacity=".74" stroke="none" />
        <path d="M15 83H132V155H15Z M15 101H132 M15 119H132 M15 137H132 M35 83V155 M102 83V155" fill="none" strokeWidth="1.4" />
        <path d="M20 92h9m12 0h47m21 0h15 M20 110h9m12 0h54m14 0h11 M20 128h9m12 0h32m36 0h17 M20 146h9m12 0h41m27 0h11" strokeWidth="2.7" />
      </g>
    </g>
  )
}

function DocumentStack() {
  return (
    <>
      <g stroke={ink} fill="none" opacity=".6">
        <path d="M81 80V201 M76 102l10-10 M76 145l10-10 M76 188l10-10" />
        <path d="M69 97H129V183H69 M69 140H129 M405 92V178 M229 11l-134 76 M429 78l-29 17 M276 161v102" strokeDasharray="3 4" />
      </g>
      <Specification offset={86} paper="#ffe9d2" />
      <Specification offset={43} paper="#fff3de" />
      <Specification offset={0} paper="#fffdf6" />
      <g transform="translate(378 165) rotate(-9)" stroke={ink}>
        <circle cx="2" cy="4" r="36" fill={ink} />
        <circle r="36" fill={orange} strokeWidth="2" />
        <circle r="31" fill="none" strokeWidth="1.1" strokeDasharray="1 3" />
        <path d="M-16 0-5 12 18-11" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
      <path d="M415 130l12-14 M423 141l21-9 M428 152l13 1" stroke={orange} strokeWidth="3" strokeLinecap="round" />
    </>
  )
}

// Each half turn passes behind the base pairs on the way up, then in front on the way down.
function Strand({ front }) {
  const y = front ? -48 : 48
  const path = [-168, -84, 0, 84].map(x => `M${x} ${y}c32 0 52 ${-2 * y} 84 ${-2 * y}`).join(' ')
  return (
    <g fill="none" strokeLinecap="round">
      <path d={path} stroke={ink} strokeWidth={front ? 17 : 14} />
      <path d={path} stroke={front ? '#3965e8' : '#96bbfe'} strokeWidth={front ? 13.5 : 10.5} />
      <path d={path} transform="translate(1 -3)" stroke="white" strokeOpacity=".52" strokeWidth="1.5" />
    </g>
  )
}

function DoubleHelix() {
  return (
    <g transform="translate(270 140) rotate(-22)">
      <g fill="none" stroke="#3b5787" opacity=".72">
        <path d="M-217 0H217 M-168-68V68 M168-68V68 M-63-48H62 M-63 48H62" strokeDasharray="4 4" />
        <path d="M-189-48V48 M-194-43l10-10 M-194 53l10-10 M-196-48h23 M-196 48h23" />
      </g>
      <Strand front={false} />
      {Array.from({ length: 33 }, (_, i) => {
        const x = (i - 16) * 10.5
        const length = Math.abs(48 * Math.cos(Math.PI * x / 84))
        if (length < 1) return null
        const highlight = Math.abs(x) <= 10.5
        return (
          <g key={x} transform={`translate(${x} 0)`}>
            <path d={`M0 ${-length}V${length}`} stroke={ink} strokeWidth="6.6" />
            <path d={`M0 ${-length}V${length}`} stroke={highlight ? orange : '#fffdf6'} strokeWidth="4" />
            <path d="M-3 0H3" stroke={ink} strokeWidth="1.5" />
          </g>
        )
      })}
      <Strand front />
      <path d="M-21-51V-64H-8 M21-51V-64H8 M-21 51V64H-8 M21 51V64H8" fill="none" stroke={orange} strokeWidth="2.2" />
    </g>
  )
}

export function ProjectArtwork({ id }) {
  const aegis = id === 'aegis'
  return (
    <svg viewBox="0 0 540 280" aria-hidden="true" focusable="false">
      <DraftingGrid warm={aegis} />
      {aegis ? <DocumentStack /> : <DoubleHelix />}
    </svg>
  )
}
