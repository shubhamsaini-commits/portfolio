import { useEffect, useRef, useState } from 'react'
import {
  ArrowDown, ArrowUp, ArrowUpRight, Check, CodeXml, Copy, Download, MapPin, Menu, X,
} from 'lucide-react'
import { LoopArrow, PaperPlane, Signature, SocialMark, Sticker, Underline } from './components/Sketches.jsx'
import { PhotoStack } from './components/PhotoStack.jsx'
import { Journey } from './components/Journey.jsx'
import { Experience, Projects } from './components/Work.jsx'
import './App.css'
import './sections.css'
import './responsive.css'

const socials = {
  GitHub: 'https://github.com/shubhamsaini-commits',
  LinkedIn: 'https://linkedin.com/in/shubham-saini-630502379',
  LeetCode: 'https://leetcode.com/u/shubham_commits/',
}
const email = 'me@shubhamsaini.xyz'
const resume = '/Shubham-Saini-Resume.docx'
const navigation = { top: 'Home', journey: 'Journey', work: 'Projects', experience: 'Experience' }

function Socials() {
  return (
    <div className="socials">
      {Object.entries(socials).map(([name, href]) => (
        <a key={name} href={href} target="_blank" rel="noreferrer" aria-label={name}>
          <SocialMark name={name} /><span>{name}</span><ArrowUpRight size={15} />
        </a>
      ))}
    </div>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('top')
  const toggle = useRef(null)

  useEffect(() => {
    const sections = [...Object.keys(navigation), 'contact'].map(id => document.getElementById(id))
    function trackSection() {
      const section = sections.findLast(el => el.getBoundingClientRect().top < window.innerHeight * 0.36)
      setActive(section?.id ?? 'top')
    }
    function closeOutside(event) {
      if (!event.target.closest('.header')) setOpen(false)
    }
    trackSection()
    window.addEventListener('scroll', trackSection, { passive: true })
    window.addEventListener('resize', trackSection)
    document.addEventListener('pointerdown', closeOutside)
    return () => {
      window.removeEventListener('scroll', trackSection)
      window.removeEventListener('resize', trackSection)
      document.removeEventListener('pointerdown', closeOutside)
    }
  }, [])

  return (
    <header className="header" onKeyDown={event => {
      if (event.key === 'Escape' && open) {
        setOpen(false)
        toggle.current.focus()
      }
    }} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false) }}>
      <div className="wrap header-inner" onClick={event => { if (event.target.closest('a')) setOpen(false) }}>
        <a className="brand" href="#top" aria-label="Shubham Saini home"><Signature /></a>
        <button type="button" className="menu-toggle" ref={toggle} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav className={open ? 'navigation expanded' : 'navigation'} id="navigation" aria-label="Main">
          {Object.entries(navigation).map(([id, label]) => (
            <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined}>{label}<Underline /></a>
          ))}
          <a className="mobile-resume" href={resume} download>Résumé <Download size={16} /></a>
        </nav>
        <div className="header-actions">
          <a className="resume" href={resume} download title="Download résumé">Résumé <Download size={16} /></a>
          <a className="button primary" href="#contact">Let’s talk <ArrowUpRight size={18} /></a>
        </div>
      </div>
    </header>
  )
}

const indiaTime = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit',
})

function Location() {
  const [time, setTime] = useState(() => indiaTime.format(new Date()))
  useEffect(() => {
    const timer = setInterval(() => setTime(indiaTime.format(new Date())), 10000)
    return () => clearInterval(timer)
  }, [])
  return <p className="location"><MapPin size={17} /> Palwal, India <span>·</span> <time>{time} IST</time></p>
}

function Hero() {
  return (
    <section className="hero wrap" id="top" aria-labelledby="name">
      <div className="hero-main">
        <div className="intro">
          <p className="status"><span /> Available for internships</p>
          <h1 id="name">Shubham<br /><em>Saini<span>.</span><Underline /></em><LoopArrow /></h1>
          <p className="bio">
            I’m a <strong>full-stack developer</strong> and CS student building <strong>AI systems</strong>. You’ll often find me at hackathons, sometimes competing, sometimes running the show.
          </p>
          <div className="hero-actions">
            <a href="#journey" className="button primary">Explore my journey <ArrowDown size={18} /></a>
            <a href="#work" className="button secondary"><CodeXml size={19} /> View projects</a>
          </div>
        </div>
        <PhotoStack />
      </div>
      <div className="hero-end">
        <Socials />
        <Location />
      </div>
    </section>
  )
}

function Contact() {
  const [copied, setCopied] = useState(false)
  const timeout = useRef(null)
  useEffect(() => () => clearTimeout(timeout.current), [])
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      clearTimeout(timeout.current)
      timeout.current = setTimeout(() => setCopied(false), 2100)
    } catch {
      window.location.href = 'mailto:' + email
    }
  }
  return (
    <footer className="contact" id="contact">
      <div className="footer-panel">
        <div className="wrap">
          <div className="footer-top">
            <div className="footer-intro">
              <h2>Let’s <em>talk</em>.<PaperPlane /></h2>
              <div className="contact-actions">
                <a href={'mailto:' + email}>{email}</a>
                <button type="button" aria-label={copied ? 'Email copied' : 'Copy email'} onClick={copyEmail}>
                  {copied ? <Check size={17} /> : <Copy size={17} />}
                </button>
                <span role="status">{copied && 'Copied!'}</span>
              </div>
              <Socials />
            </div>
            <nav aria-label="Explore">
              <h3>Explore</h3>
              <a href="#journey">My journey</a>
              <a href="#experience">Experience</a>
              <a href={resume} download>Résumé <Download size={15} /></a>
            </nav>
            <nav aria-label="Projects">
              <h3>Projects</h3>
              <a href="#aegis">AEGIS AI</a>
              <a href="#medi">MediBuddy</a>
              <a href={socials.GitHub + '?tab=repositories'} target="_blank" rel="noreferrer">
                All repos <ArrowUpRight size={16} />
              </a>
            </nav>
            <nav aria-label="Stories">
              <h3>Stories</h3>
              <a href="#techmate">CSS Battle</a>
              <a href="#hacknite">Hacknite</a>
              <a href="#devlympics">Devlympics</a>
            </nav>
          </div>
          <div className="footer-name" aria-hidden="true">
            <span>Shubham</span><Sticker /><em>Saini</em>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} Shubham Saini</span>
            <p className="status"><span /> Open to internships and collaborations</p>
            <a href="#top">Back to top <ArrowUp size={16} /></a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Journey />
        <Projects github={socials.GitHub} />
        <Experience resume={resume} />
      </main>
      <Contact />
    </>
  )
}
