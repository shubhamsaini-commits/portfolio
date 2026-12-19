import { ArrowUpRight, ChevronDown, Download } from 'lucide-react'
import { ProjectArtwork } from './ProjectArtwork.jsx'
import { SocialMark } from './Sketches.jsx'
import { cssCertificate } from '../stories.js'
import pythonCertificate from '../../story-telling/Python-Code-with-harry-certificate/1778868036733.jpg'

const projects = [
  {
    id: 'aegis',
    name: 'AEGIS AI',
    category: 'Document intelligence',
    description: 'An engineer needs to know where a vendor’s proposal falls short. AEGIS AI checks it against 30+ requirements and links each finding back to the specification.',
    stack: ['React', 'FastAPI', 'ChromaDB', 'Gemini'],
    notes: [
      ['Reading the documents', 'Splitting a table halfway through a row can change what a number means. The parser keeps tables and section headings together when it breaks PDF, DOCX and XLSX files into searchable chunks.'],
      ['Checking the evidence', 'The web app uses Gemini embeddings and ChromaDB to retrieve the relevant sections. It cites the source for each answer and ranks discrepancies by severity.'],
      ['At Devlympics', 'Our team ran a 4-bit Qwen model locally with a 24k context window. The linked web version uses Gemini and is listed as EPCmind.'],
    ],
    live: 'https://epcmind.netlify.app/',
    source: 'https://github.com/shubhamsaini-commits/EPCmind',
  },
  {
    id: 'medi',
    name: 'MediBuddy',
    category: 'Pharmacogenomics',
    description: 'A prototype that translates genetic variants into plain-language summaries of drug response guidelines. In testing, it processed a 5 MB VCF file in under two seconds.',
    stack: ['React', 'Tailwind CSS', 'FastAPI', 'MongoDB'],
    notes: [
      ['From file to report', 'A FastAPI endpoint parses the uploaded variant call format (VCF) file and maps relevant variants to CPIC guidance. The React interface groups the results into three categories.'],
      ['File handling', 'The app deletes the uploaded file after processing. The frontend runs on Netlify and the API runs on Render.'],
      ['Scope', 'This is a software demo for exploring how to present genetic data. Use sample files only. It is not a clinical decision tool.'],
    ],
    live: 'https://medi-buddyy.netlify.app/',
    source: 'https://github.com/shubhamsaini-commits/Medi-buddy',
  },
]

const roles = [
  {
    role: 'Volunteer',
    org: 'GDG Cloud Noida',
    time: 'Nov 2026 — Present',
    description: 'I volunteer at developer events. At Devverse in Okhla, I helped run the stalls and distribute meals to attendees.',
  },
  {
    role: 'Technical Lead',
    org: 'Hackers Cult',
    time: 'May 2026 — Present',
    description: 'I lead the technical team at Hackers Cult. For Hacknite, I helped build the event website and coordinated with the crew at the registration desk.',
    href: 'https://hackerscult.online',
  },
  {
    role: 'Algorithm Design Intern',
    org: 'Haryana State Higher Education Council',
    time: 'Jul 2026 — Aug 2026',
    description: 'During my month with the Indian Knowledge Systems initiative, I researched algorithms and wrote teaching material on problem solving under Dr. Girdhar Gopal.',
  },
  {
    role: 'Frontend Developer',
    org: 'TEDxSVSU Tech Team',
    time: 'Oct 2025 — Aug 2026',
    description: 'I worked with the design and content teams to build the official event site with HTML, CSS, JavaScript and Vanta.js. It served more than 500 attendees on event day.',
    href: 'https://drive.google.com/file/d/1uyk7kJbjPX5_MuveZqN3hueyt7O6XQCg/view?usp=drivesdk',
    certificate: true,
  },
  {
    role: 'Google Student Ambassador 2.0',
    org: 'Google',
    time: 'Dec 2025 — Feb 2026',
    description: 'I introduced 50+ students to Gemini and Google Workspace through workshops and ranked in the top 250 of 10,000+ ambassadors nationally.',
    href: 'https://drive.google.com/file/d/1GclQsm-bM_DszRS5xsfY5D2gfq0o5FzC/view?usp=drivesdk',
    certificate: true,
  },
]

const skills = [
  ['Languages', 'JavaScript, Python, C, C++'],
  ['Frontend', 'React, HTML, CSS, Tailwind CSS'],
  ['Backend', 'FastAPI, Django, Flask, REST APIs, MongoDB'],
  ['AI & retrieval', 'RAG pipelines, Gemini API, Claude API, ChromaDB'],
  ['Deployment', 'Git, GitHub Actions, Netlify, Render'],
]

const recognition = [
  ['Devlympics 2026', 'Finalist at NSUT with AEGIS AI, a compliance checker that ran on local hardware.'],
  ['TechMate 2026', 'First place in the CSS Battle at PW Institute of Innovation.', cssCertificate],
  ['RIFT 2026', 'Selected for the in-person round from 8,000+ participants across four cities.'],
  ['Smart India Hackathon 2025', 'Selected in the internal round among 50+ teams.'],
]

function External({ href, children, className }) {
  return <a href={href} className={className} target="_blank" rel="noreferrer">{children}<ArrowUpRight size={17} /></a>
}

export function Projects({ github }) {
  return (
    <section className="section projects wrap" id="work" aria-labelledby="projects-title">
      <div className="section-intro">
        <div>
          <p className="eyebrow">02 / Engineering</p>
          <h2 id="projects-title">Selected <em>projects</em></h2>
        </div>
        <External href={github} className="inline-link"><SocialMark name="GitHub" /> More on GitHub</External>
      </div>
      <div className="project-grid">
        {projects.map(project => (
          <article key={project.name} className="project" id={project.id}>
            <ProjectArtwork id={project.id} />
            <div className="project-body">
              <span className="kicker">{project.category}</span>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <ul className="stack-list" aria-label="Technology stack">
                {project.stack.map(tech => <li key={tech}>{tech}</li>)}
              </ul>
              <div className="project-actions">
                <External href={project.live} className="button primary">Live demo</External>
                <External href={project.source} className="inline-link"><SocialMark name="GitHub" /> Source code</External>
              </div>
              <details>
                <summary>Engineering notes <ChevronDown size={20} /></summary>
                {project.notes.map(([title, text]) => <div key={title}><h4>{title}</h4><p>{text}</p></div>)}
              </details>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export function Experience({ resume }) {
  return (
    <section className="section experience" id="experience" aria-labelledby="experience-title">
      <div className="wrap">
        <div className="section-intro">
          <div>
            <p className="eyebrow">03 / Background</p>
            <h2 id="experience-title">Experience <em>& skills</em></h2>
          </div>
          <a href={resume} download className="button secondary">Download résumé <Download size={18} /></a>
        </div>
        <div className="role-list">
          {roles.map(item => (
            <article key={item.org} className="role">
              <span className="kicker">{item.time}</span>
              <div>
                <h3>{item.role}</h3>
                {item.href ? (
                  <External href={item.href} className="inline-link">
                    {item.org}{item.certificate && ' · View certificate'}
                  </External>
                ) : <strong>{item.org}</strong>}
              </div>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
        <div className="credentials">
          <div>
            <h3>My toolkit</h3>
            <dl>{skills.map(([type, list]) => <div key={type}><dt>{type}</dt><dd>{list}</dd></div>)}</dl>
          </div>
          <div id="recognition">
            <h3>Recognition</h3>
            <dl>{recognition.map(([name, detail, url]) => (
              <div key={name}>
                <dt>{url ? <External href={url} className="inline-link">{name}</External> : name}</dt>
                <dd>{detail}</dd>
              </div>
            ))}</dl>
          </div>
          <div id="about">
            <h3>Education</h3>
            <dl>
              <div><dt>Shri Vishwakarma Skill University</dt><dd>B.Tech in Computer Science Engineering<br />2025–2029 · CGPA 8.14 / 10</dd></div>
              <div><dt><External href={pythonCertificate} className="inline-link">Python Bootcamp</External></dt><dd>CodeWithHarry · May 2026<br />Python, Flask, Git and external libraries.</dd></div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
