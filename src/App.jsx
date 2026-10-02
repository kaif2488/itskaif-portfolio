import './App.css'

const projects = [
  {
    number: '01',
    title: 'Inventory & Order Management System',
    href: 'https://github.com/kaif2488/Inventory-Management-System',
    type: 'Full-stack web application',
    summary: 'Built a full-stack inventory management application to manage products, pricing, SKUs, and stock quantities.',
    points: ['Product CRUD and inventory tracking', 'Low-stock alerts and order processing', 'Automated stock deduction and dashboard analytics'],
    stack: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'REST APIs', 'Git'],
  },
  {
    number: '02',
    title: 'Expense Tracker Backend API',
    href: 'https://github.com/kaif2488/ExpenseTracker',
    type: 'Personal project',
    summary: 'Created RESTful endpoints to add, retrieve, and delete financial transactions.',
    points: ['Income and expense filtering with date sorting', 'Input validation', 'Controller-based database operations with MySQL'],
    stack: ['Node.js', 'Express.js', 'MySQL'],
  },
  {
    number: '03',
    title: 'BULLZY REALITY Website',
    type: 'Freelance web development',
    summary: 'Led the website lifecycle for a real estate client, from UI/UX design through hosting and deployment.',
    points: ['UI/UX implementation', 'React + Vite single-page application', 'React Router navigation, hosting, and deployment'],
    stack: ['React', 'Vite', 'React Router'],
  },
]

const roles = [
  {
    dates: 'Jan 2026 — Aug 2026',
    title: 'Freelance Web Developer',
    place: 'BULLZY REALITY',
    details: ['Led the full website lifecycle from UI/UX design through hosting and deployment.', 'Built a React and Vite single-page application with React Router navigation.'],
  },
  {
    dates: 'Aug 2025 — Nov 2025',
    title: 'Full-Stack Web Developer Intern',
    place: 'Headstart · Mumbai',
    details: ['Developed React and Git features for a production Chrome extension.', 'Worked on debugging, version control, documentation, pull requests, and code review.', 'Built an automated pull request build check and an update notification feature.'],
  },
]

function SectionHeading({ number, children }) {
  return <div className="section-heading"><span className="section-number">{number}</span><h2>{children}</h2></div>
}

function ContactDoodle() {
  return (
    <svg className="contact-doodle" viewBox="0 0 38 38" fill="none" aria-hidden="true">
      <path d="M19 3c1 8 4 13 13 16-9 1-13 5-14 16-2-10-5-14-15-15 10-2 14-6 16-17Z" />
    </svg>
  )
}

function BlogPage() {
  return (
    <main className="blog-page shell" id="top">
      <section className="blog-intro" aria-labelledby="blog-title">
        <p className="eyebrow">Blog</p>
        <h1 id="blog-title">Writing about things I’m learning, building, and figuring out.</h1>
      </section>
      <section className="blog-placeholder" aria-labelledby="blog-placeholder-title">
        <p className="eyebrow">Blog / Notes</p>
        <span className="blog-mark" aria-hidden="true">✦</span>
        <h2 id="blog-placeholder-title">Working on it.</h2>
        <p>I’m currently building this section.<br />I’ll be sharing notes, experiments, and things I learn while building.</p>
        <span className="blog-code-note">// more coming soon</span>
      </section>
    </main>
  )
}

function App() {
  const isBlog = window.location.pathname.replace(/\/+$/, '') === '/blog'
  const sectionHref = (section) => isBlog ? `/#${section}` : `#${section}`

  return (
    <>
      <header className="site-header">
        <a className="wordmark" href={isBlog ? '/' : '#top'} aria-label="Kaaf, back to top">Kaaf</a>
        <nav aria-label="Main navigation">
          <a href={sectionHref('work')}>Work</a><a href={sectionHref('experience')}>Experience</a><a href="/blog" aria-current={isBlog ? 'page' : undefined}>Blog</a><a href={sectionHref('about')}>About</a><a href={sectionHref('contact')}>Contact</a>
        </nav>
      </header>

      {isBlog ? <BlogPage /> : <main id="top">
        <section className="hero shell" aria-labelledby="hero-title">
          <div className="hero-copy-column">
            <p className="eyebrow"><span className="status-dot" />Full-stack web developer <span className="eyebrow-place">· Mumbai, India</span></p>
            <h1 id="hero-title">Hi, I’m Kaaf.</h1>
            <p className="hero-lede">I build web applications, APIs, and practical software.</p>
            <p className="hero-copy">I work across the frontend and backend, building React applications, REST APIs, and database-backed systems with a focus on practical, maintainable software.</p>
            <div className="hero-actions"><a className="button button-dark" href="#work">View work <span aria-hidden="true">↘</span></a><a className="button button-light" href="#contact">Contact</a></div>
            <div className="hero-note"><span>Currently</span><p>Pursuing an MCA · Building across the web stack</p></div>
          </div>
          <video className="hero-video" src="/kaaf-code.mp4" autoPlay loop muted playsInline preload="metadata" aria-hidden="true" tabIndex="-1" />
        </section>

        <section className="section shell" id="work">
          <SectionHeading number="01">Selected work</SectionHeading>
          <div className="project-list">{projects.map((project) => (
            <article className="project" key={project.number}>
              <div className="project-index">{project.number}</div>
              <div className="project-main"><p className="eyebrow project-type">{project.type}</p><h3>{project.title}</h3><p className="project-summary">{project.summary}</p>
                <ul className="project-points">{project.points.map((point) => <li key={point}>{point}</li>)}</ul>
                <ul className="tag-list" aria-label="Technologies">{project.stack.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
                {project.href && <a className="project-link-note" href={project.href} target="_blank" rel="noreferrer">View on GitHub <span aria-hidden="true">↗</span></a>}
            </article>
          ))}</div>
        </section>

        <section className="section shell" id="experience">
          <SectionHeading number="02">Experience</SectionHeading>
          <div className="timeline">{roles.map((role) => <article className="role" key={role.title}>
            <p className="role-dates">{role.dates}</p><div className="role-content"><h3>{role.title}</h3><p className="role-place">{role.place}</p><ul>{role.details.map((detail) => <li key={detail}>{detail}</li>)}</ul></div>
          </article>)}</div>
        </section>

        <section className="section shell" id="about">
          <SectionHeading number="03">A little about me</SectionHeading>
          <div className="about-layout"><div className="about-copy"><p>I’m pursuing an MCA and focus on full-stack web development. I work with React, Node.js, Express.js, and MySQL to build REST APIs and practical software.</p><p className="about-location">Based in Mumbai, India.</p></div>
            <div className="education"><p className="eyebrow">Education</p><div className="education-item"><div><h3>MCA</h3><p>Mumbai University, Mumbai</p></div><span>Pursuing</span></div><div className="education-item"><div><h3>BCA</h3><p>Atharva Institute of Information Technology, Mumbai</p></div><span>2022 — 2025</span></div></div>
          </div>
        </section>

        <section className="contact-section" id="contact"><div className="shell contact-inner"><div className="contact-copy"><ContactDoodle /><p className="eyebrow">Get in touch</p><h2>Let’s build something useful.</h2><p>Have a project, opportunity, or idea you’d like to discuss?</p></div><div className="contact-links"><a href="mailto:Kaifsiddique2488@gmail.com">Email <small>Kaifsiddique2488@gmail.com</small></a><a href="https://www.linkedin.com/in/kaaf-siddique-209577259" target="_blank" rel="noreferrer">LinkedIn <span>↗</span></a><a href="https://github.com/kaif2488" target="_blank" rel="noreferrer">GitHub <span>↗</span></a></div></div></section>
      </main>}

      <footer className="site-footer shell"><div><strong>Kaaf Siddique</strong><span>Mumbai, India</span></div><div className="footer-links"><a href="https://github.com/kaif2488" target="_blank" rel="noreferrer">GitHub</a><a href="https://www.linkedin.com/in/kaaf-siddique-209577259" target="_blank" rel="noreferrer">LinkedIn</a><a href="mailto:Kaifsiddique2488@gmail.com">Email</a></div><p>© 2026 Kaaf Siddique</p></footer>
    </>
  )
}

export default App
