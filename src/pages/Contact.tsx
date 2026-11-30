import { profile } from '../data/portfolio'

export default function Contact() {
  const items = [
    {
      label: 'Email',
      value: profile.email,
      href: `mailto:${profile.email}`,
      icon: (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="5" width="18" height="14" rx="3" />
          <path d="m4 7 8 6 8-6" />
        </svg>
      ),
    },
    // {
    //   label: 'Phone',
    //   value: profile.phone,
    //   href: `tel:${profile.phone.replace(/\s/g, '')}`,
    //   icon: (
    //     <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    //       <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
    //     </svg>
    //   ),
    // },
    {
      label: 'LinkedIn',
      value: profile.links.linkedin.replace(/^https?:\/\//, ''),
      href: profile.links.linkedin,
      icon: (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
          <path d="M4.98 3.5a2.5 2.5 0 1 1 .02 5 2.5 2.5 0 0 1-.02-5zM3 9h4v12H3zM10 9h3.8v1.7h.05c.53-1 1.84-2.05 3.78-2.05 4.04 0 4.78 2.66 4.78 6.11V21h-4v-5.3c0-1.26-.02-2.9-1.77-2.9-1.77 0-2.04 1.38-2.04 2.8V21h-4z" />
        </svg>
      ),
    },
    {
      label: 'GitHub',
      value: profile.links.github.replace(/^https?:\/\//, ''),
      href: profile.links.github,
      icon: (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
          <path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.1c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.9 1.2 1.9 1.2 1.1 1.9 2.9 1.4 3.6 1 .1-.8.4-1.4.8-1.7-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.4 11.4 0 0 1 6 0C17.1 4.3 18.1 4.6 18.1 4.6c.7 1.7.3 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.7-2.8 5.7-5.5 6 .4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5z" />
        </svg>
      ),
    },
  ]

  return (
    <main className="page">
      <div className="page-inner">
        <header className="page-head">
          <p className="eyebrow">Contact</p>
          <h1>Let's talk.</h1>
          <p className="lede">The fastest way to reach me is by email. I also live on LinkedIn and GitHub.</p>
        </header>

        <ul className="contact-list">
          {items.map((i) => (
            <li key={i.label}>
              <a className="card glass contact-row" href={i.href} target={/^(mailto|tel):/.test(i.href) ? undefined : '_blank'} rel="noreferrer">
                <span className="contact-icon" aria-hidden="true">{i.icon}</span>
                <span className="contact-text">
                  <strong>{i.label}</strong>
                  <span className="muted small">{i.value}</span>
                </span>
                <span className="contact-arrow" aria-hidden="true">→</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </main>
  )
}
