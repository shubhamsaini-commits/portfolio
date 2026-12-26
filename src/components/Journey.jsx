import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useLenis } from 'lenis/react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Images, X } from 'lucide-react'
import { stories } from '../stories.js'
import { Underline } from './Sketches.jsx'

function Album({ story, open }) {
  const photo = story.photos[0]
  return (
    <button type="button" className="album" onClick={open} aria-label={'View ' + story.photos.length + ' photos from ' + story.event}>
      <span className="album-print">
        <img src={photo.src} loading="lazy" alt={photo.alt} />
        <span className="album-count"><Images size={16} /> {story.photos.length} photos</span>
      </span>
      <span className="caption">{story.caption}</span>
    </button>
  )
}

function Lightbox({ story, close }) {
  const lenis = useLenis()
  const dialog = useRef(null)
  const pointer = useRef(null)
  const [index, setIndex] = useState(0)
  const total = story.photos.length
  const photo = story.photos[index]
  const step = n => setIndex(i => (i + n + total) % total)

  useLayoutEffect(() => {
    const viewer = dialog.current
    lenis?.stop()
    viewer.showModal()
    return () => {
      viewer.close()
      lenis?.start()
    }
  }, [lenis])

  return (
    <dialog
      ref={dialog}
      className="viewer"
      aria-label={story.event + ' photo album'}
      onCancel={close}
      onClick={event => { if (event.target === event.currentTarget) close() }}
      onKeyDown={event => {
        if (event.key === 'ArrowRight') step(1)
        if (event.key === 'ArrowLeft') step(-1)
      }}
    >
      <div className="viewer-header">
        <strong>{story.event} · {story.month} 2026</strong>
        <button className="arrow-button" type="button" onClick={close} aria-label="Close album"><X /></button>
      </div>
      <div
        className="viewer-image"
        onTouchStart={event => { pointer.current = event.touches[0].clientX }}
        onTouchEnd={event => {
          const dx = event.changedTouches[0].clientX - pointer.current
          if (Math.abs(dx) > 48) step(dx < 0 ? 1 : -1)
        }}
      >
        <img key={photo.src} src={photo.src} alt={photo.alt} className={photo.sideways ? 'sideways' : ''} />
      </div>
      <div className="viewer-footer">
        <button className="arrow-button" type="button" onClick={() => step(-1)} aria-label="Previous photo"><ArrowLeft /></button>
        <p aria-live="polite"><span>{index + 1} / {total}</span>{photo.alt}</p>
        <button className="arrow-button" type="button" onClick={() => step(1)} aria-label="Next photo"><ArrowRight /></button>
      </div>
    </dialog>
  )
}

export function Journey() {
  const list = useRef(null)
  const [chapter, setChapter] = useState(0)
  const [opened, setOpened] = useState(null)

  useEffect(() => {
    // Follow native scrolling so the reader can always stop or skip ahead.
    const entries = Array.from(list.current.children)
    function followStory() {
      const line = window.innerHeight * 0.54
      const index = entries.findLastIndex(item => item.getBoundingClientRect().top < line)
      setChapter(Math.max(0, index))
    }
    followStory()
    window.addEventListener('scroll', followStory, { passive: true })
    window.addEventListener('resize', followStory)
    return () => {
      window.removeEventListener('scroll', followStory)
      window.removeEventListener('resize', followStory)
    }
  }, [])

  return (
    <section className="journey section" id="journey" aria-labelledby="journey-title">
      <div className="wrap">
        <div className="section-intro">
          <div>
            <p className="eyebrow">01 / Photo journal</p>
            <h2 id="journey-title">My <em>journey<Underline /></em></h2>
          </div>
          <p>In February, I was wearing a participant badge. By August, I was checking other people in. Here’s how that happened.</p>
        </div>
        <div className="journal">
          <div className="sticky-album">
            <Album key={chapter} story={stories[chapter]} open={() => setOpened(stories[chapter])} />
            <nav className="chapter-nav" aria-label="Jump to an event">
              {stories.map((story, i) => (
                <a key={story.id} href={'#' + story.id} aria-label={story.event} aria-current={chapter === i ? 'step' : undefined}>0{i + 1}</a>
              ))}
            </nav>
          </div>
          <div className="chapters" ref={list}>
            {stories.map((story, i) => {
              const external = story.link?.href.startsWith('https:')
              return (
                <article className={'chapter' + (chapter === i ? ' reading' : '')} key={story.id} id={story.id}>
                  <p className="kicker">{story.month} 2026 <span>·</span> {story.event}</p>
                  <h3>{story.title}</h3>
                  <div className="inline-album">
                    <Album story={story} open={() => setOpened(story)} />
                  </div>
                  {story.text.map(line => <p key={line}>{line}</p>)}
                  {story.link && (
                    <a className="inline-link" href={story.link.href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}>
                      {story.link.label} {external ? <ArrowUpRight /> : <ArrowRight />}
                    </a>
                  )}
                </article>
              )
            })}
          </div>
        </div>
      </div>
      {opened && <Lightbox story={opened} close={() => setOpened(null)} />}
    </section>
  )
}
