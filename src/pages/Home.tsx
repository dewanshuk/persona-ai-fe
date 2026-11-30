import { Link } from 'react-router-dom'
import { certifications, education, experience, profile, projects, skills } from '../data/portfolio'

export default function Home() {
  const companies = experience.length
  const azureCount = certifications.filter((c) => c.issuer === 'Azure').length
  const githubCount = certifications.filter((c) => c.issuer === 'GitHub').length

  return (
    <main className="page">
      <div className="page-inner">
        <section className="hero">
          {/* <p className="eyebrow">Portfolio</p> */}
          <h1>
            Hi, I'm <em>{profile.name.split(' ')[0]}</em>.<br />
            {profile.tagline}
          </h1>
          <p className="lede">
            {profile.role} at {profile.company} · {profile.yearsOfExperience}+ years across {companies}{' '}
            {companies === 1 ? 'company' : 'companies'}.
          </p>
          <div className="hero-actions">
            <a className="act" href={profile.resumeUrl} target="_blank" rel="noreferrer">
              <span>Resume</span>
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v12M6 9l6 6 6-6M4 21h16" /></svg>
            </a>
            <Link to="/chat" className="act ghost">
              <span>Chat with Persona AI</span>
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </Link>
          </div>

          <div className="stats">
            <Link to="/experience" className="stat glass">
              <span className="stat-label">Experience</span>
              <span className="stat-value">{profile.yearsOfExperience}+ yrs</span>
            </Link>
            <Link to="/experience" className="stat glass">
              <span className="stat-label">Companies</span>
              <span className="stat-value">{companies}</span>
            </Link>
            <Link to="/certifications" className="stat glass">
              <span className="stat-label">Certifications</span>
              <span className="stat-value">{azureCount + githubCount}</span>
            </Link>
          </div>
        </section>

        <Section title="Skills">
          <SkillGrid />
        </Section>

        <Section
          title="Selected projects"
          action={<Link to="/projects" className="section-link">See all →</Link>}
        >
          <div className="card-grid card-grid-2">
            {projects.map((p) => (
              <article key={p.name} className="card glass">
                <h3>{p.name}</h3>
                <p>{p.summary}</p>
                <ul className="tags">
                  {p.stack.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                {p.link && (
                  <Link to={p.link} className="card-link">
                    {p.linkLabel ?? 'Open'} →
                  </Link>
                )}
              </article>
            ))}
          </div>
        </Section>

        <Section
          title="Certifications"
          action={<Link to="/certifications" className="section-link">See all →</Link>}
        >
          <p className="muted">
            {azureCount} Azure · {githubCount} GitHub
          </p>
          <div className="card-grid">
            {certifications.map((c) => (
              <a
                key={c.name}
                className="card glass cert-card"
                href={c.url}
                target="_blank"
                rel="noreferrer"
              >
                <span className={`chip chip-${c.issuer.toLowerCase()}`}>{c.issuer}</span>
                <h3>{c.name}</h3>
                <p className="muted">{c.code}</p>
              </a>
            ))}
          </div>
        </Section>

        <Section title="Education">
          <div className="card-grid">
            {education.map((e) => (
              <article key={e.institution} className="card glass">
                <h3>{e.degree}</h3>
                <p className="muted">{e.institution}</p>
                <p className="muted small">
                  {e.period} · Score {e.score}
                </p>
              </article>
            ))}
          </div>
        </Section>

        <footer className="page-footer">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <Link to="/contact">Get in touch →</Link>
        </footer>
      </div>
    </main>
  )
}

function SkillGrid() {
  return (
    <div className="card-grid">
      {skills.map((g) => (
        <article key={g.title} className="card glass">
          <h3>{g.title}</h3>
          <ul className="tags">
            {g.items.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  )
}

function Section({
  title,
  action,
  children,
}: {
  title: string
  action?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <section className="section">
      <header className="section-head">
        <h2>{title}</h2>
        {action}
      </header>
      {children}
    </section>
  )
}
