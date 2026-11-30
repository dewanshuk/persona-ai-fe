import { education, experience, profile } from '../data/portfolio'

export default function Experience() {
  return (
    <main className="page">
      <div className="page-inner">
        <header className="page-head">
          <p className="eyebrow">Journey</p>
          <h1>Experience</h1>
          <p className="lede">
            {profile.yearsOfExperience}+ years across {experience.length}{' '}
            {experience.length === 1 ? 'company' : 'companies'}.
          </p>
        </header>

        <ol className="timeline">
          {experience.map((e) => (
            <li key={e.company + e.period} className="timeline-item">
              <div className="timeline-dot" aria-hidden="true" />
              <article className="card glass">
                <div className="row">
                  <h3>{e.role}</h3>
                  <span className="muted small">{e.period}</span>
                </div>
                <p className="muted">{e.company}</p>
                {e.groups.map((g, i) => (
                  <div key={g.title ?? i} className="exp-group">
                    {g.title && <h4>{g.title}</h4>}
                    <ul className="bullets">
                      {g.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </article>
            </li>
          ))}
        </ol>

        <section className="section">
          <header className="section-head">
            <h2>Education</h2>
          </header>
          <div className="card-grid">
            {education.map((ed) => (
              <article key={ed.institution} className="card glass">
                <h3>{ed.degree}</h3>
                <p className="muted">{ed.institution}</p>
                <p className="muted small">
                  {ed.period} · Score {ed.score}
                </p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
