import { useEffect, useState } from 'react'
import { profile, projects, experience, skills, education } from './data/portfolio'
import './App.css'

function Icon({ name = 'arrow', className = '' }) {
  const paths = {
    arrow: <path d="M7 17 17 7M7 7h10v10" />,
    down: <><path d="M12 3v12m-5-5 5 5 5-5" /><path d="M5 16v4h14v-4" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 6 9 7 9-7" /></>,
    code: <path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-14-2 18" />,
    layers: <path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5" />,
    database: <><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0" /></>,
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    close: <path d="m6 6 12 12M6 18 18 6" />,
    check: <path d="m5 12 4 4L19 6" />,
    location: <><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2" /></>,
  }
  return <svg className={`icon ${className}`} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name] || paths.arrow}</svg>
}

function ResumeLink({ className = 'button button-outline', children = 'Download resume' }) {
  return <a className={className} href={profile.resume} download="Kaaf_Siddique_Resume.pdf">{children}<Icon name="down" /></a>
}

function ExternalLink({ href, children, className = '', label }) {
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>{children}<Icon /></a>
}

function Header({ isBlog }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const sectionHref = (section) => isBlog ? `/#${section}` : `#${section}`

  useEffect(() => {
    if (!menuOpen) return
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        document.getElementById('menu-toggle')?.focus()
      }
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  return (
    <header className="site-header">
      <div className="header-inner shell">
        <a className="wordmark" href={isBlog ? '/' : '#top'} aria-label="Kaaf Siddique, home"><span className="monogram">ks<span>.</span></span><span>Kaaf Siddique</span></a>
        <button className="menu-toggle" id="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="main-navigation" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMenuOpen(!menuOpen)}><Icon name={menuOpen ? 'close' : 'menu'} /></button>
        <nav className={`main-navigation ${menuOpen ? 'is-open' : ''}`} id="main-navigation" aria-label="Main navigation" onClick={(event) => { if (event.target.closest('a')) setMenuOpen(false) }}>
          <a href={sectionHref('work')}>Work</a>
          <a href={sectionHref('experience')}>Experience</a>
          <a href={sectionHref('about')}>About</a>
          <a href={sectionHref('contact')}>Contact</a>
          <ResumeLink className="nav-resume">Resume</ResumeLink>
        </nav>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero shell" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow hero-eyebrow"><span className="small-dot" />Full-stack web developer</p>
        <h1 id="hero-title">Kaaf <em>Siddique.</em></h1>
        <p className="hero-description">I’m a developer in Mumbai working with React, Node.js, and MySQL. I’ve delivered client websites and contributed to a production Chrome extension. Currently pursuing my MCA.</p>
        <div className="hero-actions"><a className="button button-primary" href="#work">Explore my work<Icon /></a><ResumeLink /></div>
        <div className="hero-socials"><span><Icon name="location" />Mumbai, India</span><span className="social-divider" aria-hidden="true" /><ExternalLink href={profile.github}>GitHub</ExternalLink><ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink></div>
      </div>
      <img className="desk-art" src="/undraw_working-at-home_usrj.svg" width="960" height="636" alt="" />
    </section>
  )
}

function Tags({ items }) {
  return <ul className="tag-list" aria-label="Technologies">{items.map((item) => <li key={item}>{item}</li>)}</ul>
}

function ProjectCard({ project, featured = false }) {
  return (
    <article className={`project-card ${featured ? 'project-featured' : ''}`}>
      <div className="project-content">
        <div className="project-topline"><p className="eyebrow">{project.category}</p></div>
        <h3>{project.title}</h3>
        <p className="project-summary">{project.summary}</p>
        <ul className="project-points">{project.highlights.map((point) => <li key={point}><Icon name="check" />{point}</li>)}</ul>
        <Tags items={project.stack} />
        <div className="project-actions">{project.live && <ExternalLink className="text-link" href={project.live} label={`Visit ${project.title} live website`}>Visit live site</ExternalLink>}{project.github && <ExternalLink className="text-link" href={project.github} label={`View ${project.title} source code on GitHub`}>View source</ExternalLink>}{!project.live && !project.github && <a className="text-link" href="#contact">Discuss this project<Icon /></a>}</div>
      </div>
    </article>
  )
}

function Work() {
  return <section className="section shell" id="work" aria-labelledby="work-title"><h2 id="work-title">Selected work</h2><ProjectCard project={projects[0]} featured /><div className="project-grid">{projects.slice(1).map((project) => <ProjectCard key={project.number} project={project} />)}</div></section>
}

function Experience() {
  return (
    <section className="section shell" id="experience" aria-labelledby="experience-title">
      <h2 id="experience-title">Experience</h2>
      <div className="timeline">{experience.map((role) => <article className="role" key={role.company}><div className="role-meta"><p className="role-dates">{role.dates}</p><span className="role-type">{role.type}</span></div><div className="role-content"><h3>{role.title}</h3><p className="role-company">{role.company}<span> / {role.location}</span></p><ul>{role.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>{role.stack && <p className="role-stack">{role.stack.join(' / ')}</p>}</div></article>)}</div>
      <div className="additional-experience"><span className="eyebrow">Also along the way</span><p><strong>Sports Analyst · Hudl India Pvt. Ltd.</strong><span>Feb – Jun 2026 · Mumbai</span></p><p>Supported sports analysis operations in the Assist Competitive department.</p></div>
    </section>
  )
}

function About() {
  return (
    <section className="section shell" id="about" aria-labelledby="about-title">
      <h2 id="about-title">About & skills</h2>
      <div className="about-layout"><div className="about-copy"><p>I enjoy connecting the pieces: a clear interface, a useful API, and a database that makes it all work.</p><p>My experience spans independently delivering client websites, collaborating through pull requests, and building backend projects. I like understanding the problem, working through the details, and seeing the result go live.</p><p>I’m a BCA graduate, currently pursuing a Master of Computer Applications at KES College, Mumbai University.</p><ResumeLink className="text-link">Get the full resume</ResumeLink></div><div className="skills-panel"><h3 className="eyebrow">My toolkit</h3>{skills.map((group) => <div className="skill-group" key={group.label}><h4>{group.label}</h4><p>{group.items.join(' · ')}</p></div>)}</div></div>
      <div className="education"><p className="eyebrow">Education</p>{education.map((item) => <div className="education-item" key={item.degree}><span className="education-mark" aria-hidden="true">↗</span><div><h3>{item.degree}</h3><p>{item.school}</p></div><span className="education-date">{item.dates}</span></div>)}</div>
    </section>
  )
}

function Contact() {
  const [copyState, setCopyState] = useState('idle')

  useEffect(() => {
    if (copyState === 'idle') return
    const timer = window.setTimeout(() => setCopyState('idle'), 3500)
    return () => window.clearTimeout(timer)
  }, [copyState])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopyState('copied')
    } catch {
      setCopyState('error')
    }
  }

  return <section className="contact-section" id="contact" aria-labelledby="contact-title"><div className="shell contact-inner"><div className="contact-copy"><p className="eyebrow"><span className="small-dot" />Let’s connect</p><h2 id="contact-title">Have a role in mind?<br /><span>Let’s talk.</span></h2><p>I’d love to hear about full-stack, frontend, or backend development opportunities.</p><a className="button button-primary" href={`mailto:${profile.email}`}>Start a conversation<Icon name="mail" /></a></div><div className="contact-details"><p className="eyebrow">Find me here</p><div className="email-row"><a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}</a><button className="copy-email" type="button" onClick={copyEmail} aria-label="Copy email address">{copyState === 'copied' ? 'Copied!' : 'Copy'}</button></div><span className="copy-status" role="status">{copyState === 'copied' ? 'Email address copied.' : copyState === 'error' ? 'Please select and copy the email address above.' : ''}</span><ExternalLink href={profile.linkedin}>LinkedIn<span className="contact-handle">Let’s connect professionally</span></ExternalLink><ExternalLink href={profile.github}>GitHub<span className="contact-handle">Explore the code</span></ExternalLink><ResumeLink className="contact-resume">Download resume<span className="contact-handle">PDF</span></ResumeLink></div></div></section>
}

function BlogPage() {
  return <main className="blog-page shell" id="main-content"><div id="top" /><p className="eyebrow">Notes & experiments</p><h1>Always a work<br /><span>in progress.</span></h1><p>I’m putting together notes on what I learn while building for the web. There are no posts published yet.</p><a href="/#work" className="button button-primary">Explore my projects<Icon /></a></main>
}

function Footer() {
  return <footer className="site-footer shell"><a className="footer-name" href="/">Kaaf Siddique<span>Full-stack developer · Mumbai, India</span></a><div><a href="/blog">Notes</a><a href="#top">Back to top ↑</a><span>© {new Date().getFullYear()}</span></div></footer>
}

function App() {
  const isBlog = window.location.pathname.replace(/\/+$/, '') === '/blog'

  useEffect(() => {
    document.title = isBlog ? 'Notes | Kaaf Siddique' : 'Kaaf Siddique | Full-Stack Web Developer in Mumbai'
  }, [isBlog])

  return <><a className="skip-link" href="#main-content">Skip to content</a><Header isBlog={isBlog} />{isBlog ? <BlogPage /> : <main id="main-content"><div id="top" /><Hero /><Work /><Experience /><About /><Contact /></main>}<Footer /></>
}

export default App
