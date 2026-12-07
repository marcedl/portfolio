import { useState } from 'react'
import NetworkMap from './components/NetworkMap'
import Timeline from './components/Timeline'
import ProjectGraph from './components/ProjectGraph'
import { profile, projects, learningLog, education, languages, roles } from './data'
import useScrollEffects from './useScrollEffects'

const FILTERS = ['All', 'AI', 'Automation', 'Work']

export default function App() {
  const [filter, setFilter] = useState('All')
  const [activeId, setActiveId] = useState(null)
  const { scrolly, step, careerRef } = useScrollEffects()
  const shown = filter === 'All' ? projects : projects.filter((p) => p.kind === filter)

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

      <header className="hero" data-tone="dark">
        <div className="hero-text">
          <h1>{profile.name}</h1>
          <p className="hero-role">{profile.role}</p>
          <p className="hero-intro">{profile.intro}</p>
          <nav className="hero-nav" aria-label="Sections">
            <a href="#career">Career</a>
            <a href="#projects">Projects</a>
            <a href="#learning">Learning log</a>
            <a href="#education">Education</a>
          </nav>
        </div>
        <NetworkMap />
      </header>

      <main id="main">
        <section
          id="career"
          ref={careerRef}
          data-tone="light"
          className={`section alt ${scrolly ? 'career-scrolly' : ''}`}
          style={scrolly ? { height: `calc(100vh + ${roles.length * 55}vh)` } : undefined}
        >
          <div className="career-sticky">
            <div className="section-head">
              <h2>From the lab to the model</h2>
              <p>
                A decade in brewing supply chain taught me where operations break and where data can fix them.
                Since 2022 I lead that shift.{' '}
                {scrolly ? 'Keep scrolling to move through each role.' : 'Select a role to see what it involved.'}
              </p>
            </div>
            <Timeline step={scrolly ? step : null} />
          </div>
        </section>

        <section id="projects" className="section" data-tone="dark">
          <div className="section-head">
            <h2>Projects</h2>
            <p>
              Each project links to the skills it uses. Point at a card or a node to trace its connections, and drag
              the nodes to rearrange the map.
            </p>
          </div>

          <div className="filters" role="group" aria-label="Filter projects">
            {FILTERS.map((f) => (
              <button
                key={f}
                className={f === filter ? 'chip on' : 'chip'}
                aria-pressed={f === filter}
                onClick={() => {
                  setFilter(f)
                  setActiveId(null)
                }}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="projects">
            <ul className="project-list" onMouseLeave={() => setActiveId(null)}>
              {shown.map((p) => (
                <li
                  key={p.id}
                  className={`project kind-${p.kind.toLowerCase()} ${activeId === p.id ? 'active' : ''}`}
                  onMouseEnter={() => setActiveId(p.id)}
                  onFocus={() => setActiveId(p.id)}
                >
                  <div className="project-top">
                    <h3>{p.name}</h3>
                    <span className="kind">{p.kind}</span>
                  </div>
                  <p>{p.summary}</p>
                  {p.repo ? (
                    <a href={p.repo} target="_blank" rel="noreferrer">
                      View code on GitHub
                    </a>
                  ) : (
                    <span className="no-code">Internal project, no public code</span>
                  )}
                </li>
              ))}
            </ul>
            <ProjectGraph projects={shown} activeId={activeId} onActivate={setActiveId} />
          </div>
        </section>

        <section id="learning" className="section alt" data-tone="light">
          <div className="section-head">
            <h2>Learning log</h2>
            <p>Smaller builds from courses, kept public to show the path from first scripts to AI apps.</p>
          </div>
          <ul className="log">
            {learningLog.map((l) => (
              <li key={l.name}>
                <a href={l.repo} target="_blank" rel="noreferrer">
                  {l.name}
                </a>
                <span>{l.note}</span>
              </li>
            ))}
          </ul>
        </section>

        <section id="education" className="section edu" data-tone="dark">
          <div className="section-head">
            <h2>Education &amp; certifications</h2>
          </div>
          <ol className="edu-list">
            {education.map((e) => (
              <li key={e.title}>
                <span className="edu-year">{e.year}</span>
                <span className="edu-title">{e.title}</span>
                <span className="edu-org">{e.org}</span>
                {e.topics && (
                  <ul className="edu-topics" aria-label="Key subjects">
                    {e.topics.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
          <p className="langs">Languages: {languages.join(', ')}</p>
        </section>
      </main>

      <footer className="footer alt" data-tone="light">
        <p>{profile.name}</p>
        <ul>
          {profile.links.map((l) => (
            <li key={l.label}>
              <a href={l.href} target="_blank" rel="noreferrer">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </footer>
    </>
  )
}
