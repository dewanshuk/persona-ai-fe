import { Link } from 'react-router-dom'
import { projects } from '../data/portfolio'

export default function Projects() {
  return (
    <main className="page">
      <div className="page-inner">
        <header className="page-head">
          <p className="eyebrow">Work</p>
          <h1>Projects</h1>
          <p className="lede">Things I've built and shipped.</p>
        </header>

        <div className="card-grid card-grid-2">
          {projects.map((p) => (
            <article key={p.name} className="card glass">
              <h3>{p.name}</h3>
              <p>{p.summary}</p>
              <ul className="bullets">
                {p.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              <ul className="tags">
                {p.stack.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              {p.link && (
                p.link.startsWith('/') ? (
                  <Link to={p.link} className="card-link">
                    {p.linkLabel ?? 'Open'} →
                  </Link>
                ) : (
                  <a href={p.link} target="_blank" rel="noreferrer" className="card-link">
                    {p.linkLabel ?? 'Open'} →
                  </a>
                )
              )}
            </article>
          ))}
        </div>
      </div>
    </main>
  )
}
