import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileText,
  Mail,
  MapPin,
} from 'lucide-react'
import './App.css'

gsap.registerPlugin(ScrollTrigger)

const FoundryScene = lazy(() => import('./components/FoundryScene.jsx'))

const links = {
  github: 'https://github.com/shubhamsaini-commits',
  linkedin: 'https://linkedin.com/in/shubham-saini-630502379',
  leetcode: 'https://leetcode.com/u/shubham_commits/',
  email: 'mailto:shubham.saini.dev.cse@gmail.com',
  resume: '/Shubham-Saini-Resume.docx',
}

const proof = [
  { value: '30+', label: 'requirements cross-checked' },
  { value: '<2s', label: 'to process a 5 MB VCF' },
  { value: 'TOP 250', label: 'of 10,000+ ambassadors' },
  { value: '500+', label: 'TEDx attendees served' },
]

const projects = [
  {
    id: '01',
    name: 'EPCmind',
    eyebrow: 'DOCUMENT INTELLIGENCE / 2026',
    thesis: 'Turns a fragmented EPC document stack into one source of truth.',
    description:
      'A retrieval and compliance system for data-centre EPC teams. It ingests specifications, submittals, RFIs and schedules, then returns cited answers and severity-ranked deviations.',
    stack: ['React', 'FastAPI', 'ChromaDB', 'Gemini'],
    metrics: [
      ['30+', 'requirements checked'],
      ['03', 'document formats'],
      ['RAG', 'cited answers'],
    ],
    live: 'https://epcmind.netlify.app/',
    code: 'https://github.com/shubhamsaini-commits/EPCmind',
    visual: 'epc',
  },
  {
    id: '02',
    name: 'MediBuddy',
    eyebrow: 'PHARMACOGENOMICS / 2026',
    thesis: 'Makes genetic drug-safety guidance legible, fast and private.',
    description:
      'A full-stack application that parses VCF files and translates CPIC guidance into clear safe, adjust-dosage or avoid recommendations—with automatic deletion after processing.',
    stack: ['React', 'FastAPI', 'MongoDB', 'CPIC'],
    metrics: [
      ['<2s', 'for a 5 MB file'],
      ['ZERO', 'user data retained'],
      ['03', 'safety classes'],
    ],
    live: 'https://medi-buddyy.netlify.app/',
    code: 'https://github.com/shubhamsaini-commits/Medi-buddy',
    visual: 'med',
  },
]

const experience = [
  {
    period: 'JUL 2026 — NOW',
    role: 'Algorithm Design Intern',
    org: 'Haryana State Higher Education Council',
    detail:
      'Research, academic writing and digital content development for the IKS Algorithm Designing and Problem Solving initiative, guided by Dr. Girdhar Gopal.',
  },
  {
    period: 'OCT 2025 — NOW',
    role: 'Frontend Developer',
    org: 'TEDxSVSU Tech Team',
    detail:
      'Designed and shipped the official event site under a tight deadline. The production experience served 500+ attendees on event day.',
    href: 'https://tedxsvsu.in/',
  },
  {
    period: 'TECH TEAM',
    role: 'Organising Team Member',
    org: 'HackersCult',
    detail:
      'Supports technical logistics for Hacknite, a national-level hackathon, and contributed to the official HackersCult website.',
    href: 'https://hackerscult.online',
  },
]

const skillGroups = [
  {
    number: 'A',
    title: 'Interfaces',
    lead: 'Clear, fast product surfaces.',
    items: ['React.js', 'JavaScript ES6+', 'HTML5 / CSS3', 'Tailwind CSS'],
  },
  {
    number: 'B',
    title: 'Systems',
    lead: 'Reliable backends and APIs.',
    items: ['Python', 'FastAPI', 'Django', 'REST APIs', 'MongoDB'],
  },
  {
    number: 'C',
    title: 'Intelligence',
    lead: 'AI grounded in source material.',
    items: ['RAG pipelines', 'Gemini API', 'Claude API', 'ChromaDB', 'Document ingestion'],
  },
  {
    number: 'D',
    title: 'Delivery',
    lead: 'From commit to production.',
    items: ['Git / GitHub', 'GitHub Actions', 'Netlify', 'Render', 'Agile workflows'],
  },
]

const recognition = [
  {
    index: 'R/01',
    title: '1st Place — CSS Battle',
    meta: 'TECHMATE 2026 · PW INSTITUTE OF INNOVATION',
    href: 'https://drive.google.com/file/d/1P7OVfQ1wPxti-xuG3lefaW_AsGy337J5/view?usp=sharing',
  },
  {
    index: 'R/02',
    title: 'Smart India Hackathon',
    meta: '2025 INTERNAL ROUND · SELECTED AMONG 50+ TEAMS',
  },
  {
    index: 'R/03',
    title: "RIFT'26 Offline Round",
    meta: 'SELECTED AMONG 8,000+ PARTICIPANTS · 4 CITIES',
  },
  {
    index: 'R/04',
    title: 'Google Student Ambassador',
    meta: 'TOP 250 OF 10,000+ NATIONALLY',
    href: 'https://drive.google.com/file/d/1GclQsm-bM_DszRS5xsfY5D2gfq0o5FzC/view?usp=drivesdk',
  },
]

function ExternalLink({ href, children, className = '', ...props }) {
  return (
    <a className={className} href={href} target="_blank" rel="noreferrer" {...props}>
      {children}
    </a>
  )
}

function ProjectDiagram({ type }) {
  if (type === 'epc') {
    return (
      <div className="project-diagram epc-diagram" aria-hidden="true">
        <div className="diagram-label">INGEST / PARSE / GROUND / VERIFY</div>
        <div className="doc-stack">
          <span>SPEC</span>
          <span>RFI</span>
          <span>XLSX</span>
        </div>
        <div className="data-rail">
          {Array.from({ length: 7 }, (_, index) => (
            <i key={index} />
          ))}
        </div>
        <div className="answer-node">
          <small>GROUNDED OUTPUT</small>
          <strong>CITED / 94%</strong>
          <span>Deviation severity: HIGH</span>
        </div>
      </div>
    )
  }

  return (
    <div className="project-diagram med-diagram" aria-hidden="true">
      <div className="diagram-label">VCF / ANALYSE / CLASSIFY / DELETE</div>
      <div className="gene-sequence">
        {'ACGTTCGATCAGTGCA'.split('').map((letter, index) => (
          <span key={`${letter}-${index}`} className={index === 7 ? 'is-hit' : ''}>
            {letter}
          </span>
        ))}
      </div>
      <div className="safety-result">
        <div>
          <small>VARIANT</small>
          <strong>CYP2C19</strong>
        </div>
        <span className="result-pill">ADJUST DOSAGE</span>
      </div>
      <div className="privacy-note">AUTO DELETE / ZERO RETENTION</div>
    </div>
  )
}

function App() {
  const appRef = useRef(null)
  const progressRef = useRef(null)
  const [copied, setCopied] = useState(false)
  const year = new Date().getFullYear()

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return undefined

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      wheelMultiplier: 0.9,
    })

    const update = (time) => lenis.raf(time * 1000)
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(update)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(update)
      lenis.destroy()
    }
  }, [])

  useLayoutEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return undefined

    const context = gsap.context(() => {
      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } })
      intro
        .from('.site-header', { y: -28, opacity: 0, duration: 0.7 })
        .from('.hero-kicker', { y: 20, opacity: 0, duration: 0.55 }, '-=0.35')
        .from(
          '.hero-line > span',
          { yPercent: 120, rotate: 2, duration: 0.9, stagger: 0.1 },
          '-=0.3',
        )
        .from('.hero-support > *', { y: 18, opacity: 0, duration: 0.6, stagger: 0.08 }, '-=0.5')
        .from('.cinematic-hud', { opacity: 0, duration: 0.8 }, '-=0.65')

      const heroStory = gsap.timeline({
        scrollTrigger: {
          trigger: '.cinematic-hero',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.65,
        },
      })

      heroStory
        .to('.hero-intro', { autoAlpha: 0, yPercent: -12, duration: 0.14, ease: 'none' }, 0.08)
        .fromTo(
          '.hero-beat-input',
          { autoAlpha: 0, xPercent: 8 },
          { autoAlpha: 1, xPercent: 0, duration: 0.12, ease: 'none' },
          0.22,
        )
        .to('.hero-beat-input', { autoAlpha: 0, xPercent: -6, duration: 0.1, ease: 'none' }, 0.4)
        .fromTo(
          '.hero-beat-system',
          { autoAlpha: 0, xPercent: -8 },
          { autoAlpha: 1, xPercent: 0, duration: 0.12, ease: 'none' },
          0.48,
        )
        .to('.hero-beat-system', { autoAlpha: 0, xPercent: 6, duration: 0.1, ease: 'none' }, 0.66)
        .fromTo(
          '.hero-beat-output',
          { autoAlpha: 0, scale: 0.88 },
          { autoAlpha: 1, scale: 1, duration: 0.13, ease: 'none' },
          0.73,
        )
        .to('.hero-beat-output', { autoAlpha: 0, yPercent: -10, duration: 0.08, ease: 'none' }, 0.96)
        .fromTo(
          '.cinematic-progress-fill',
          { scaleX: 0 },
          { scaleX: 1, duration: 1, ease: 'none' },
          0,
        )

      gsap.utils.toArray('[data-reveal]').forEach((element) => {
        gsap.from(element, {
          y: 42,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 86%',
            once: true,
          },
        })
      })

      gsap.utils.toArray('.project-card').forEach((card) => {
        gsap.from(card, {
          clipPath: 'inset(0 0 100% 0)',
          duration: 1.1,
          ease: 'power4.inOut',
          scrollTrigger: { trigger: card, start: 'top 80%', once: true },
        })
      })

      gsap.to(progressRef.current, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { start: 0, end: 'max', scrub: 0.15 },
      })
    }, appRef)

    return () => context.revert()
  }, [])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('shubham.saini.dev.cse@gmail.com')
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = links.email
    }
  }

  return (
    <div className="app" ref={appRef}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="scroll-progress" ref={progressRef} aria-hidden="true" />

      <header className="site-header">
        <a className="brand" href="#top" aria-label="Shubham Saini — home">
          <span>SS</span>
          <small>FULL-STACK / AI SYSTEMS</small>
        </a>
        <nav className="main-nav" aria-label="Primary navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#recognition">Recognition</a>
        </nav>
        <a className="header-contact" href="#contact">
          Start a conversation <ArrowUpRight size={15} strokeWidth={2.5} />
        </a>
      </header>

      <main id="main">
        <section className="cinematic-hero" id="top" aria-label="Shubham Saini — full-stack and AI systems portfolio">
          <div className="cinematic-sticky">
            <Suspense fallback={<div className="foundry-fallback" aria-hidden="true" />}>
              <FoundryScene />
            </Suspense>

            <div className="foundry-grid" aria-hidden="true">
              <i /><i /><i /><i />
            </div>

            <div className="hero-intro">
              <p className="hero-kicker">
                <span className="status-dot" /> Palwal, India · Available for ambitious work
              </p>
              <h1 className="hero-title" aria-label="I build software that makes complex things useful">
                <span className="hero-line"><span>I BUILD</span></span>
                <span className="hero-line"><span>SOFTWARE THAT</span></span>
                <span className="hero-line hero-line-accent"><span>MAKES COMPLEX</span></span>
                <span className="hero-line"><span>THINGS USEFUL.</span></span>
              </h1>
              <div className="hero-support">
                <p>
                  I’m Shubham Saini—a computer science student building full-stack products and AI systems that turn difficult information into clear action.
                </p>
              </div>
            </div>

            <div className="hero-beat hero-beat-input">
              <span className="hero-beat-index">01 / WHO I AM</span>
              <h2>I’m Shubham.<br /><em>I build across the stack.</em></h2>
              <p>A computer science student from Palwal, India—drawn to products where software makes hard information easier to act on.</p>
            </div>

            <div className="hero-beat hero-beat-system">
              <span className="hero-beat-index">02 / HOW I WORK</span>
              <div className="beat-command" aria-hidden="true">
                <span>QUESTION</span><i />
                <span>BUILD</span><i />
                <span>REFINE</span>
              </div>
              <h2>Curious by default.<br /><em>Precise on purpose.</em></h2>
              <p>I move from interface to API to AI, then keep iterating until the whole experience feels clear, fast and useful.</p>
            </div>

            <div className="hero-beat hero-beat-output">
              <span className="hero-beat-index">03 / THE MINDSET</span>
              <h2>STUDENT TITLE.<br /><em>BUILDER MINDSET.</em></h2>
              <p>Always learning. Always shipping.</p>
            </div>

            <div className="cinematic-hud" aria-hidden="true">
              <span>SHUBHAM SAINI / SYSTEMS 2026</span>
              <div className="cinematic-progress"><i className="cinematic-progress-fill" /></div>
              <span>SCROLL / ENTER THE FOUNDRY ↓</span>
            </div>
          </div>
        </section>

        <section className="hero-exit-actions" aria-label="Portfolio actions">
          <span>THE FOUNDRY OPENS INTO THE WORK / 2026</span>
          <div className="hero-actions">
            <a className="button button-solid" href="#work">
              Explore the systems <ArrowDown size={17} />
            </a>
            <a className="button button-plain" href={links.resume} download>
              <Download size={17} /> Download résumé
            </a>
          </div>
        </section>

        <section className="proof-strip" aria-label="Selected impact metrics">
          {proof.map((item, index) => (
            <div className="proof-item" key={item.value} data-reveal>
              <span className="proof-index">0{index + 1}</span>
              <strong>{item.value}</strong>
              <p>{item.label}</p>
            </div>
          ))}
        </section>

        <section className="manifesto-section" id="about">
          <div className="section-tag" data-reveal>
            <span>00</span>
            <p>OPERATING PRINCIPLE</p>
          </div>
          <div className="manifesto-copy" data-reveal>
            <p className="manifesto-lead">
              Not technology for the sake of technology. I build systems that find the signal, protect the person and ship into the real world.
            </p>
            <div className="manifesto-note">
              <span className="mono-label">CURRENT FOCUS</span>
              <p>Full-stack web engineering, source-grounded AI and interfaces for complex domains.</p>
            </div>
          </div>
        </section>

        <section className="work-section" id="work">
          <div className="section-heading" data-reveal>
            <div>
              <span className="section-number">01 / SELECTED SYSTEMS</span>
              <h2>Built to<br />do real work.</h2>
            </div>
            <p>
              Two production-minded applications where interface, backend and intelligence work as one system.
            </p>
          </div>

          <div className="projects-list">
            {projects.map((project) => (
              <article className={`project-card project-${project.visual}`} key={project.name}>
                <div className="project-topline">
                  <span>{project.id}</span>
                  <p>{project.eyebrow}</p>
                  <span>CASE STUDY</span>
                </div>
                <div className="project-layout">
                  <div className="project-copy">
                    <h3>{project.name}</h3>
                    <p className="project-thesis">{project.thesis}</p>
                    <p className="project-description">{project.description}</p>
                    <ul className="stack-list" aria-label={`${project.name} technology stack`}>
                      {project.stack.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                    <div className="project-links">
                      <ExternalLink className="project-link project-link-primary" href={project.live}>
                        Open live system <ArrowUpRight size={17} />
                      </ExternalLink>
                      <ExternalLink className="project-link" href={project.code}>
                        <FileText size={17} /> Source code
                      </ExternalLink>
                    </div>
                  </div>
                  <div className="project-visual">
                    <ProjectDiagram type={project.visual} />
                    <div className="project-metrics">
                      {project.metrics.map(([value, label]) => (
                        <div key={label}>
                          <strong>{value}</strong>
                          <span>{label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="field-work" data-reveal>
            <div className="field-work-heading">
              <span>03—04</span>
              <h3>Built with teams.<br />Shipped for people.</h3>
            </div>
            <div className="field-work-grid">
              <ExternalLink href="https://tedxsvsu.in/" className="field-card">
                <span className="mono-label">TEDxSVSU / FRONTEND</span>
                <strong>Event experience for 500+ attendees.</strong>
                <p>HTML, CSS, JavaScript, Vanta.js</p>
                <ArrowUpRight />
              </ExternalLink>
              <ExternalLink href="https://hackerscult.online" className="field-card field-card-dark">
                <span className="mono-label">HACKERSCULT / ORGANISING TEAM</span>
                <strong>Technical work for a national hackathon community.</strong>
                <p>Website development, event logistics</p>
                <ArrowUpRight />
              </ExternalLink>
            </div>
          </div>
        </section>

        <section className="experience-section">
          <div className="section-heading section-heading-dark" data-reveal>
            <div>
              <span className="section-number">02 / FIELD LOG</span>
              <h2>Learning by<br />shipping.</h2>
            </div>
            <p>A working timeline across engineering, research and community.</p>
          </div>
          <div className="experience-list">
            {experience.map((item, index) => (
              <article className="experience-row" key={item.org} data-reveal>
                <span className="experience-index">0{index + 1}</span>
                <p className="experience-period">{item.period}</p>
                <div className="experience-title">
                  <h3>{item.role}</h3>
                  <p>{item.org}</p>
                </div>
                <p className="experience-detail">{item.detail}</p>
                {item.href ? (
                  <ExternalLink href={item.href} className="round-link" aria-label={`Visit ${item.org}`}>
                    <ArrowUpRight />
                  </ExternalLink>
                ) : <span className="round-link round-link-static">—</span>}
              </article>
            ))}
          </div>
        </section>

        <section className="skills-section">
          <div className="section-heading" data-reveal>
            <div>
              <span className="section-number">03 / CAPABILITY MAP</span>
              <h2>One stack.<br />Four layers.</h2>
            </div>
            <p>I work across the product surface, the system underneath it and the delivery path into production.</p>
          </div>
          <div className="skills-grid">
            {skillGroups.map((group) => (
              <article className="skill-card" key={group.title} data-reveal>
                <div className="skill-card-head">
                  <span>{group.number}</span>
                  <h3>{group.title}</h3>
                </div>
                <p>{group.lead}</p>
                <ul>
                  {group.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="recognition-section" id="recognition">
          <div className="recognition-intro" data-reveal>
            <span className="section-number">04 / RECOGNITION</span>
            <h2>Proof outside<br />the codebase.</h2>
            <p>Competition, community and selection under pressure.</p>
          </div>
          <div className="recognition-list">
            {recognition.map((item) => {
              const content = (
                <>
                  <span>{item.index}</span>
                  <strong>{item.title}</strong>
                  <p>{item.meta}</p>
                  {item.href ? <ArrowUpRight /> : <span className="recognition-mark">★</span>}
                </>
              )
              return item.href ? (
                <ExternalLink className="recognition-row" href={item.href} key={item.index}>
                  {content}
                </ExternalLink>
              ) : (
                <div className="recognition-row" key={item.index}>{content}</div>
              )
            })}
          </div>
        </section>

        <section className="education-section">
          <div className="education-number" aria-hidden="true">8.14</div>
          <div className="education-copy" data-reveal>
            <span className="section-number">05 / EDUCATION</span>
            <h2>Computer Science<br />in progress.</h2>
            <div className="education-meta">
              <div>
                <strong>Shri Vishwakarma Skill University</strong>
                <p>B.Tech · Computer Science Engineering</p>
              </div>
              <div>
                <strong>2025—2029</strong>
                <p>CGPA 8.14 / 10</p>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-aside" data-reveal>
            <span className="status-dot status-dot-light" />
            <p>Open to internships, collaborations and difficult problems.</p>
          </div>
          <div className="contact-main">
            <span className="section-number">06 / MAKE CONTACT</span>
            <h2 data-reveal>HAVE A DIFFICULT<br />PROBLEM? <em>GOOD.</em></h2>
            <div className="contact-actions" data-reveal>
              <a className="contact-email" href={links.email}>
                <Mail />
                <span>shubham.saini.dev.cse@gmail.com</span>
                <ArrowUpRight />
              </a>
              <button className="copy-button" type="button" onClick={copyEmail} aria-live="polite">
                {copied ? <Check size={18} /> : <Copy size={18} />}
                {copied ? 'COPIED' : 'COPY EMAIL'}
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-identity">
          <strong>SHUBHAM SAINI</strong>
          <p><MapPin size={15} /> Palwal, Haryana, India</p>
        </div>
        <div className="footer-links">
          <ExternalLink href={links.github}><ArrowUpRight size={17} /> GitHub</ExternalLink>
          <ExternalLink href={links.linkedin}><ArrowUpRight size={17} /> LinkedIn</ExternalLink>
          <ExternalLink href={links.leetcode}><FileText size={17} /> LeetCode</ExternalLink>
        </div>
        <p className="footer-copy">© {year} · DESIGNED & BUILT WITH INTENT</p>
      </footer>
    </div>
  )
}

export default App
