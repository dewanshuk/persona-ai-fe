import { certifications } from '../data/portfolio'

export default function Certifications() {
  const azure = certifications.filter((c) => c.issuer === 'Azure')
  const github = certifications.filter((c) => c.issuer === 'GitHub')

  return (
    <main className="page">
      <div className="page-inner">
        <header className="page-head">
          <p className="eyebrow">Credentials</p>
          <h1>Certifications</h1>
          <p className="lede">
            {azure.length} Azure · {github.length} GitHub · click any badge to verify.
          </p>
        </header>

        <Group title="Azure" items={azure} />
        <Group title="GitHub" items={github} />
      </div>
    </main>
  )
}

function Group({ title, items }: { title: string; items: typeof certifications }) {
  if (items.length === 0) return null
  return (
    <section className="section">
      <header className="section-head">
        <h2>{title}</h2>
        <span className="muted small">{items.length}</span>
      </header>
      <div className="card-grid">
        {items.map((c) => (
          <a
            key={c.code}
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
    </section>
  )
}
