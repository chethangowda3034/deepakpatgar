import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'

const projects = [
  { title: 'GR DIGITAL ADS GRID', category: 'SOCIAL MEDIA', number: '01', kind: 'grid', accent: '#e11d48', client: 'GR Digital Ads', tools: 'Canva, Content Strategy', desc: 'A cohesive social media grid and promotional carousel system for consistent brand recognition.' },
  { title: 'URBAN FIT D2C', category: 'AD CREATIVES', number: '02', kind: 'urban', accent: '#38bdf8', client: 'Urban Fit', tools: 'Canva, Meta Ads', desc: 'High-converting apparel ad concepts for D2C streetwear and launch campaigns.' },
  { title: 'PROMO SLIDES', category: 'AD CREATIVES', number: '03', kind: 'slides', accent: '#0f172a', client: 'Urban Fit Campaign', tools: 'Canva, Layout Design', desc: 'Multi-card product launch visuals built around bold calls to action.' },
  { title: 'BOLD TYPE', category: 'BRANDING', number: '04', kind: 'type', accent: '#38bdf8', client: 'Editorial Series', tools: 'Typography, Canva', desc: 'A high-contrast poster series exploring negative space and editorial grids.' },
  { title: 'DP MONOGRAM', category: 'BRANDING', number: '05', kind: 'monogram', accent: '#38bdf8', client: 'Personal Identity', tools: 'Vector Grid, Brand System', desc: 'A geometric monogram designed for digital, social, and dark surfaces.' },
  { title: 'CAMPUS ARENA', category: 'BRANDING', number: '06', kind: 'event', accent: '#7dd3fc', client: 'Srinivas University', tools: 'Canva, Event Graphics', desc: 'Event announcements and stage visuals for competitions with more than 100 participants.' },
  { title: 'PULSE STORIES', category: 'SOCIAL MEDIA', number: '07', kind: 'stories', accent: '#fbbf24', client: 'Social Visual Systems', tools: 'Canva, Story Templates', desc: 'Modular vertical stories and highlight covers for consistent daily storytelling.' },
  { title: 'PROMO REELS', category: 'REELS & MOTION', number: '08', kind: 'reels', accent: '#f43f5e', client: 'Short-Form Content', tools: 'CapCut, Motion Design', desc: 'Beat-matched edits with kinetic type and retention-driven visual hooks.' },
]

function Brand({ small = false }) {
  return (
    <div className={`brand ${small ? 'brand-small' : ''}`} aria-label="Deepak Patgar logo">
      <span>DP</span>
    </div>
  )
}

function App() {
  const [activeFilter, setActiveFilter] = useState('ALL WORKS')
  const [selectedProject, setSelectedProject] = useState(null)
  const [menuIndex, setMenuIndex] = useState(0)
  const [sticky, setSticky] = useState(false)
  const [toast, setToast] = useState('')

  useEffect(() => {
    const onScroll = () => setSticky(window.scrollY > window.innerHeight * 0.55)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(''), 2600)
    return () => window.clearTimeout(timer)
  }, [toast])

  useEffect(() => {
    const onKey = (event) => {
      if (selectedProject) {
        if (event.key === 'Escape') setSelectedProject(null)
        return
      }
      if (window.scrollY < window.innerHeight * 0.65) {
        if (event.key === 'ArrowDown') setMenuIndex((value) => (value + 1) % 3)
        if (event.key === 'ArrowUp') setMenuIndex((value) => (value + 2) % 3)
        if (event.key === 'Enter' && document.activeElement?.tagName !== 'BUTTON') {
          document.querySelectorAll('.menu-btn')[menuIndex]?.click()
        }
      }
      if (event.key === 'Escape') setSelectedProject(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuIndex, selectedProject])

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  const copyText = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text)
      setToast(`${label} COPIED`)
    } catch {
      setToast(`${label}: ${text}`)
    }
  }

  const visibleProjects = activeFilter === 'ALL WORKS'
    ? projects
    : projects.filter((project) => project.category === activeFilter)

  return (
    <>
      <div className="cursor-glow" />

      <header className={`sticky-nav ${sticky ? 'sticky-visible' : ''}`}>
        <nav aria-label="Primary navigation">
          <a href="#hero" aria-label="Home"><Brand small /></a>
          <button onClick={() => scrollTo('profile')}>PROFIL</button>
          <button onClick={() => scrollTo('projects')}>PROJECT</button>
          <button onClick={() => scrollTo('contact')}>CONTACT PERSON</button>
        </nav>
      </header>

      <main>
        <section id="hero" className="slide hero">
          <div className="topbar">
            <a className="studio-mark" href="#hero"><Brand small /><span>DEEPAK PATGAR // VISUAL STUDIO</span></a>
            <div className="availability"><i />AVAILABLE FOR FREELANCE</div>
          </div>

          <div className="hero-content">
            <div className="portrait-card hero-portrait-card">
              <img src="/profile.jpg" alt="Deepak Patgar" />
            </div>
            <div className="hero-title">
              <div className="title-row"><h1>PORTFOLIO</h1><span>2026</span></div>
              <div className="role"><i />GRAPHIC DESIGNER &amp; VISUAL CREATOR</div>
              <div className="game-menu" role="menu" aria-label="Portfolio start menu">
                {[
                  ['START', 'profile'],
                  ['PROJECTS', 'projects'],
                  ['CONTACT', 'contact'],
                ].map(([label, target], index) => (
                  <button
                    key={label}
                    type="button"
                    className={`menu-btn ${menuIndex === index ? 'selected' : ''}`}
                    onMouseEnter={() => setMenuIndex(index)}
                    onClick={() => scrollTo(target)}
                  >
                    <b>‹</b>{label}<b>›</b>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="hintbar"><span>USE [↑ / ↓] + [ENTER] OR CLICK TO SELECT</span><span>BENGALURU / MANGALURU, IN</span></div>
        </section>

        <section id="profile" className="slide profile-section">
          <div className="section-nav"><div className="section-tag"><Brand small /><span>SECTION 01 // IDENTITY</span></div></div>
          <div className="profile-grid">
            <div className="profile-left">
              <p>HELLO, I AM</p>
              <h2>DEEPAK PATGAR</h2>
              <div className="portrait-card profile-portrait-card">
                <img src="/profile.jpg" alt="Deepak Patgar studio portrait" />
              </div>
            </div>
            <div className="profile-right">
              <div>
                <h3>ABOUT ME</h3>
                <p className="bio">HI, I'M DEEPAK PATGAR. I SPECIALIZE IN GRAPHIC DESIGN, SCROLL-STOPPING SOCIAL MEDIA CREATIVES, HIGH-IMPACT AD VISUALS, AND DYNAMIC SHORT-FORM REELS EDITING. BLENDING CLEAN VISUAL HIERARCHY WITH AUDIENCE-FOCUSED STORYTELLING, I DESIGN BRAND ASSETS AND CAMPAIGN GRAPHICS THAT STAND OUT ACROSS DIGITAL PLATFORMS.</p>
              </div>
              <div>
                <h3>CREATIVE &amp; DESIGN SKILLS</h3>
                <div className="skills">
                  {[
                    ['Canva', '95%', 'cyan'], ['CapCut', '90%', 'dark'], ['Ad', 'Creatives', 'rose'],
                    ['Reels', 'Editing', 'violet'], ['Grid', 'Branding', 'green'], ['Copy', '& Hooks', 'amber'],
                  ].map(([main, sub, tone]) => (
                    <div className={`skill ${tone}`} key={main}><strong>{main}</strong><small>{sub}</small></div>
                  ))}
                </div>
              </div>
              <div className="experience-grid">
                <article><h4>EDUCATION</h4><p><strong>2023 – 2027</strong><br />SRINIVAS UNIVERSITY, MANGALURU<br /><span>B.Tech — AI &amp; Machine Learning</span></p></article>
                <article><h4>CREATIVE EXPERIENCE</h4><p><strong>GR DIGITAL ADS &amp; URBAN FIT (2026)</strong><br /><span>Social media posts, brand grids &amp; D2C ad creatives</span></p></article>
              </div>
              <article className="languages"><h4>LANGUAGE [COMMUNICATION]</h4>
                {[['ENGLISH', '95'], ['KANNADA', '100'], ['HINDI', '85']].map(([language, percent]) => (
                  <div className="language" key={language}><div><span>{language}</span><b>{percent}%</b></div><div className="bar"><i style={{ width: `${percent}%` }} /></div></div>
                ))}
              </article>
            </div>
          </div>
        </section>

        <section id="projects" className="slide projects-section">
          <div className="projects-heading"><h2>RECAP PROJECT 2026</h2><span>CREATIVE ARCHIVE</span></div>
          <p className="section-note">CLICK ANY ARTWORK CARD TO INSPECT THE DESIGN CASE STUDY</p>
          <div className="filters">
            {['ALL WORKS', 'SOCIAL MEDIA', 'AD CREATIVES', 'BRANDING', 'REELS & MOTION'].map((filter) => (
              <button key={filter} className={activeFilter === filter ? 'active' : ''} onClick={() => setActiveFilter(filter)}>{filter}</button>
            ))}
          </div>
          <div className="bento">
            {visibleProjects.map((project) => (
              <article key={project.number} className={`project-card project-${project.kind}`} onClick={() => setSelectedProject(project)}>
                <div className="card-top"><span>{project.category}</span><b>{project.number}</b></div>
                {project.kind === 'grid' && (
                  <div className="grid-art"><i>GR</i><i>ADS</i><i>26</i><div><strong>GR DIGITAL ADS GRID</strong><span>Cohesive Canva feed system</span></div></div>
                )}
                {project.kind === 'monogram' && <div className="monogram-art"><i>DP</i><i>DP</i></div>}
                {project.kind === 'type' && <strong className="type-art">BOLD TYPE</strong>}
                {project.kind === 'urban' && <strong className="card-title">{project.title}</strong>}
                {project.kind === 'slides' && <strong className="card-title">{project.title}</strong>}
                {project.kind === 'event' && <strong className="card-title">{project.title}</strong>}
                {project.kind === 'stories' && <strong className="card-title amber">{project.title}</strong>}
                {project.kind === 'reels' && <strong className="card-title">{project.title}</strong>}
                <div className="card-foot">VIEW CASE STUDY <span>→</span></div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="slide contact-section">
          <div className="contact-grid">
            <div className="contact-left">
              <div className="orbit">
                <svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="94" /><circle cx="100" cy="6" r="4" /></svg>
                <div className="orbit-photo"><img src="/profile.jpg" alt="Deepak Patgar" /></div>
              </div>
              <div className="contact-copy">
                <h3>CONTACT ME</h3>
                <button onClick={() => copyText('+91 87622 75684', 'PHONE')}><i>☎</i><span>+91 87622 75684</span><b>COPY</b></button>
                <button onClick={() => copyText('deepakpatgar103@gmail.com', 'EMAIL')}><i>✉</i><span>deepakpatgar103@gmail.com</span><b>COPY</b></button>
                <div className="instagram"><i>IG</i><span>@deepu21204</span></div>
              </div>
            </div>
            <div className="thank-you"><h2>THANK YOU <span>2026</span></h2></div>
          </div>
          <footer><p>© 2026 <strong>DEEPAK PATGAR</strong>. ALL RIGHTS RESERVED.</p><a href="#hero">BACK TO TOP ↑</a></footer>
        </section>
      </main>

      {selectedProject && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={() => setSelectedProject(null)}>
          <div className="modal" onClick={(event) => event.stopPropagation()}>
            <div className="modal-banner" style={{ background: `linear-gradient(135deg, ${selectedProject.accent}, #071522)` }}>
              <div><span>{selectedProject.category}</span><button onClick={() => setSelectedProject(null)} aria-label="Close">×</button></div>
              <h3>{selectedProject.title}</h3>
            </div>
            <div className="modal-body">
              <div className="modal-meta"><div><small>CLIENT / CONTEXT</small><strong>{selectedProject.client}</strong></div><div><small>TOOLS &amp; DELIVERABLES</small><strong>{selectedProject.tools}</strong></div></div>
              <div><small>CREATIVE OVERVIEW</small><p>{selectedProject.desc}</p></div>
              <button className="close-preview" onClick={() => setSelectedProject(null)}>CLOSE PREVIEW</button>
            </div>
          </div>
        </div>
      )}
      {toast && <div className="toast">{toast}</div>}
    </>
  )
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>)
