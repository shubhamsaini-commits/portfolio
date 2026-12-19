import { useRef, useState } from 'react'
import { ArrowDownRight, ArrowLeft, ArrowRight } from 'lucide-react'
import portrait from '../../story-telling/ME/menobg.jpg'
import { stories } from '../stories.js'
import { Rays, Sticker } from './Sketches.jsx'

const snapshots = [
  { id: 'portrait', src: portrait, alt: 'Shubham Saini with a blue backpack', caption: 'Hello, world!' },
  ...stories.map(({ id, photos, cover = 0, caption }) => ({ id, caption, ...photos[cover] })),
]
const backPrint = snapshots.find(shot => shot.id === 'devlympics')
const middlePrint = snapshots.find(shot => shot.id === 'techmate')

function ChalkMarks() {
  return (
    <svg className="chalk-marks" viewBox="0 0 340 340" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M62 69Q77 66 79 46q1 20 16 21-15 5-16 22Q76 71 62 69ZM98 41l2-13m-8 7 15 1" />
      <path d="M252 102l-13 14 17 6m8 1 5-32m8 6 16 8-12 15" />
      <path d="M301 217c-1 14-3 19-16 23 13 1 18 3 20 19 1-15 3-19 17-23-16 0-18-6-21-19Z" />
    </svg>
  )
}

export function PhotoStack() {
  const [index, setIndex] = useState(0)
  const drag = useRef(null)
  const current = snapshots[index]
  const count = snapshots.length
  const change = (step) => setIndex(i => (i + step + count) % count)

  function handleKey(event) {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      change(event.key === 'ArrowLeft' ? -1 : 1)
    }
  }

  return (
    <div className="photo-stack" role="region" aria-roledescription="carousel" aria-label="My photo album" onKeyDown={handleKey}>
      <div className="prints">
        <div className="print print-back" aria-hidden="true">
          <img src={backPrint.src} alt="" />
        </div>
        <div className="print print-middle" aria-hidden="true">
          <img src={middlePrint.src} alt="" />
        </div>
        <div className="print print-front">
          <button
            type="button"
            className="print-photo"
            aria-label={current.alt + '. Show next photo'}
            onClick={() => {
              if (drag.current !== 'swiped') change(1)
              drag.current = null
            }}
            onPointerDown={event => {
              drag.current = event.clientX
              event.currentTarget.setPointerCapture(event.pointerId)
            }}
            onPointerUp={event => {
              const diff = event.clientX - drag.current
              if (Math.abs(diff) > 45) {
                change(diff < 0 ? 1 : -1)
                drag.current = 'swiped'
              }
            }}
          >
            <span className="snapshot" key={current.id}>
              <img src={current.src} className={index === 0 ? 'portrait' : ''} style={{ objectPosition: current.focus }} alt={current.alt} draggable="false" fetchPriority="high" />
              {index === 0 && <ChalkMarks />}
            </span>
          </button>
          <a
            className="caption"
            href={index === 0 ? '#journey' : '#' + current.id}
            aria-label={index === 0 ? 'Read my story' : 'Read the story behind ' + current.caption}
            aria-live="polite"
          >
            {current.caption}
            {index === 0 ? (
              <svg width="29" height="28" viewBox="0 0 32 30" fill="none" aria-hidden="true">
                <path d="M16 26C-12 9 6-6 14 10 23-7 39 4 16 26Z" stroke="var(--orange)" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            ) : <ArrowDownRight size={23} color="var(--orange)" />}
          </a>
        </div>
        <div className="tape" aria-hidden="true" />
        <Sticker />
        <Rays />
      </div>
      <div className="photo-controls">
        <button className="arrow-button" type="button" onClick={() => change(-1)} aria-label="Previous snapshot"><ArrowLeft /></button>
        <div className="photo-dots">
          {snapshots.map((shot, i) => (
            <button type="button" key={shot.id} onClick={() => setIndex(i)} aria-label={'Photo ' + (i + 1) + ' of ' + count + ' – ' + shot.caption} aria-current={index === i ? 'true' : undefined} />
          ))}
        </div>
        <button className="arrow-button" type="button" onClick={() => change(1)} aria-label="Next snapshot"><ArrowRight /></button>
      </div>
    </div>
  )
}
