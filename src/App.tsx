import type { CSSProperties, ReactNode } from 'react';
import {
  certifications,
  deansList,
  education,
  experience,
  profile,
  projects,
  recognition,
  skills,
} from './data';
import { trackSpotlight, useActiveSection, useReveal, useTheme } from './motion';

const NAV = [
  { id: 'work', label: 'Work' },
  { id: 'projects', label: 'Projects' },
  { id: 'recognition', label: 'Recognition' },
  { id: 'contact', label: 'Contact' },
];
const NAV_IDS = NAV.map((n) => n.id);

const delay = (i: number) => ({ '--d': `${i * 60}ms` }) as CSSProperties;

function Arrow() {
  return (
    <svg className="arrow" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
      <path d="M3.5 8.5l5-5M4.5 3.5h4v4" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Icon({ name }: { name: 'github' | 'linkedin' | 'mail' | 'sun' | 'moon' }) {
  const paths: Record<string, ReactNode> = {
    github: (
      <path
        fill="currentColor"
        d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"
      />
    ),
    linkedin: (
      <path
        fill="currentColor"
        d="M13.63 13.63h-2.37V9.92c0-.89-.02-2.03-1.24-2.03-1.24 0-1.43.97-1.43 1.97v3.77H6.22V6h2.28v1.04h.03c.32-.6 1.09-1.24 2.25-1.24 2.4 0 2.85 1.58 2.85 3.64v4.19zM3.56 4.96a1.37 1.37 0 110-2.75 1.37 1.37 0 010 2.75zM4.75 13.63H2.37V6h2.38v7.63zM14.82 0H1.18C.53 0 0 .52 0 1.15v13.7C0 15.48.53 16 1.18 16h13.64c.65 0 1.18-.52 1.18-1.15V1.15C16 .52 15.47 0 14.82 0z"
      />
    ),
    mail: (
      <path fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" d="M1.5 3.5h13v9h-13zM1.8 3.8L8 8.6l6.2-4.8" />
    ),
    sun: (
      <g fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
        <circle cx="8" cy="8" r="3" />
        <path d="M8 1v1.5M8 13.5V15M1 8h1.5M13.5 8H15M3 3l1 1M12 12l1 1M3 13l1-1M12 4l1-1" />
      </g>
    ),
    moon: <path fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" d="M13.5 9.5A5.5 5.5 0 016.5 2.5a5.5 5.5 0 107 7z" />,
  };
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

function Header() {
  const active = useActiveSection(NAV_IDS);
  const [theme, toggle] = useTheme();
  return (
    <header className="topbar">
      <div className="container topbar-inner">
        <a href="#top" className="brand">
          <span className="brand-mark">jb</span>
          <span className="brand-name">John Andrew Balbarosa</span>
        </a>
        <nav aria-label="Sections">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} className={active === n.id ? 'active' : ''}>
              {n.label}
            </a>
          ))}
          <button className="icon-btn" onClick={toggle} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
          </button>
        </nav>
      </div>
    </header>
  );
}

function Section({ id, label, title, children }: { id: string; label: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="section">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">{label}</span>
          <h2>{title}</h2>
        </div>
        {children}
      </div>
    </section>
  );
}

export default function App() {
  useReveal();
  return (
    <>
      <Header />
      <main id="top">
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <p className="eyebrow reveal" style={delay(0)}>
                <span className="status-dot" aria-hidden="true" />
                {profile.role} ·{' '}
                <a className="inline-link" href={profile.mapUrl} target="_blank" rel="noreferrer">
                  {profile.location}
                </a>
              </p>
              <h1 className="reveal" style={delay(1)}>
                {profile.name}
              </h1>
              <p className="lede reveal" style={delay(2)}>
                {profile.summary}
              </p>
              <div className="actions reveal" style={delay(3)}>
                <a className="btn primary" href={`mailto:${profile.email}`}>
                  <Icon name="mail" /> Get in touch
                </a>
                <a className="btn" href={profile.links.github} target="_blank" rel="noreferrer">
                  <Icon name="github" /> GitHub
                </a>
                <a className="btn" href={profile.links.linkedin} target="_blank" rel="noreferrer">
                  <Icon name="linkedin" /> LinkedIn
                </a>
              </div>
            </div>
            <figure className="portrait reveal" style={delay(2)}>
              <img src={profile.portrait} alt="Portrait of John Andrew Balbarosa" width="526" height="529" />
            </figure>
          </div>

        </section>

        <Section id="work" label="01 — Experience" title="Where I work">
          <ol className="timeline">
            {experience.map((job, i) => (
              <li key={job.company} className="job reveal" style={delay(i)}>
                <div className="job-side">
                  <span className="mono">{job.period}</span>
                  <span className="muted small">{job.meta}</span>
                </div>
                <div>
                  <h3>
                    {job.role} <span className="at">at</span> {job.company}
                  </h3>
                  <ul className="points">
                    {job.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="projects" label="02 — Projects" title="Selected work, with the numbers">
          <div className="grid">
            {projects.map((p, i) => (
              <article key={p.name} className="card reveal" style={delay(i % 2)} onMouseMove={trackSpotlight}>
                <div className="card-top">
                  <h3>{p.name}</h3>
                  <div className="card-links">
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noreferrer" aria-label={`${p.name} live site`}>
                        Live <Arrow />
                      </a>
                    )}
                    <a href={p.repo} target="_blank" rel="noreferrer" aria-label={`${p.name} source code`}>
                      Code <Arrow />
                    </a>
                  </div>
                </div>
                <p className="muted">{p.blurb}</p>
                <p className="metric">{p.metric}</p>
                <ul className="tags">
                  {p.tech.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Section>

        <Section id="recognition" label="03 — Recognition" title="Verified credentials">
          <div className="split">
            <div className="reveal">
              <h3 className="sub">Dean's List</h3>
              <p className="muted small">Five terms. Each one links to its verified credential.</p>
              <ul className="deans">
                {deansList.map((d) => (
                  <li key={d.term}>
                    <a href={d.url} target="_blank" rel="noreferrer">
                      <span className={`medal ${d.level.toLowerCase()}`}>{d.level}</span>
                      <span className="mono">{d.term}</span>
                      <Arrow />
                    </a>
                  </li>
                ))}
              </ul>

              <h3 className="sub">Certifications</h3>
              <ul className="rows">
                {certifications.map((c) => (
                  <li key={c.name}>
                    <div>
                      <a className="inline-link strong" href={c.url} target="_blank" rel="noreferrer">
                        {c.name} <Arrow />
                      </a>
                      <span className="muted small">{c.issuer}</span>
                    </div>
                    <span className="mono muted">{c.when}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="reveal" style={delay(1)}>
              <h3 className="sub">Roles & awards</h3>
              <ul className="rows">
                {recognition.map((r) => (
                  <li key={r.title}>
                    <div>
                      {r.url ? (
                        <a className="inline-link strong" href={r.url} target="_blank" rel="noreferrer">
                          {r.title} <Arrow />
                        </a>
                      ) : (
                        <strong>{r.title}</strong>
                      )}
                      <span className="muted small">{r.detail}</span>
                    </div>
                    <span className="mono muted">{r.when}</span>
                  </li>
                ))}
              </ul>

              <h3 className="sub">Education</h3>
              <ul className="rows">
                <li>
                  <div>
                    <strong>{education.school}</strong>
                    <span className="muted small">{education.degree}</span>
                  </div>
                  <span className="mono muted">{education.period}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="skills reveal">
            {skills.map((s) => (
              <div key={s.group}>
                <span className="eyebrow">{s.group}</span>
                <ul className="tags">
                  {s.items.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <section id="contact" className="section contact">
          <div className="container reveal">
            <span className="eyebrow">04 — Contact</span>
            <h2>Let's build something measurable.</h2>
            <p className="lede">Open to internships, engineering roles and collaborations. Email is the fastest way to reach me.</p>
            <a className="email-link" href={`mailto:${profile.email}`}>
              {profile.email} <Arrow />
            </a>
            <div className="actions">
              <a className="btn" href={profile.links.github} target="_blank" rel="noreferrer">
                <Icon name="github" /> GitHub
              </a>
              <a className="btn" href={profile.links.linkedin} target="_blank" rel="noreferrer">
                <Icon name="linkedin" /> LinkedIn
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}
