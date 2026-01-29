import './App.css'

const profile = {
  name: 'Sihang Yu',
  role: 'Active AI Developer',
  location: 'Based in Espoo Finland',
  intro:
    'I am interested in practical AI applications and using AI to deliver value to society. I build AI agents and full-stack apps, stay open-minded, and keep learning new tools.',
}

const projects = [
  {
    title: 'Sales Insights Agent',
    summary:
      'A full-stack AI sales analytics assistant that turns natural language into SQL insights.',
    stack: ['Web App', 'AI'],
    liveUrl: 'https://sales-insights-agent.vercel.app',
    repoUrl: 'https://github.com/SihangYu7/sales-insights-agent',
  },
  {
    title: 'LCD AI Prototype',
    summary:
      'An interactive low-code prototype with a built-in AI assistant for research on LCD+AI, metacognition, and human-AI interaction.',
    stack: ['Prototype', 'AI'],
    liveUrl: 'https://interactive-prototype-v6.vercel.app',
    repoUrl: 'https://github.com/SihangYu7/LCD-AI-Prototype',
  },
  {
    title: 'Max Verstappen F1 Quiz',
    summary:
      'Device-Agnostic Design with Flutter and Dart Course Project 1.',
    stack: ['Course Project', 'Web'],
    liveUrl: 'https://project1max-3c8ef.web.app/',
    repoUrl: 'https://github.com/SihangYu7/2025-Fall-DAD',
  },
  {
    title: 'F1 team memory game using flame engine',
    summary:
      'Device-Agnostic Design with Flutter and Dart Course Project 2',
    stack: ['Course Project', 'Web'],
    liveUrl: 'https://project2memory.web.app/',
    repoUrl: 'https://github.com/SihangYu7/2025-Fall-DAD',
  },
]

const skills = [
  {
    title: 'AI/LLM',
    items: ['LangChain', 'OpenAI SDK', 'Prompt Chaining', 'Claude Code', 'Codex'],
  },
  {
    title: 'Backend',
    items: ['Python', 'Flask', 'SQLAlchemy', 'REST APIs', 'JWT'],
  },
  {
    title: 'Data',
    items: ['Databricks SQL', 'Supabase Postgres', 'SQL'],
  },
  {
    title: 'Frontend',
    items: ['React', 'JavaScript', 'TypeScript', 'Vite', 'Flutter', 'Dart'],
  },
  {
    title: 'DevOps',
    items: ['Railway', 'Vercel', 'Docker'],
  },
]

const contactLinks = [
  {
    label: 'Email',
    value: 'sihang.yu1@gmail.com',
    href: 'mailto:sihang.yu1@gmail.com',
  },
  {
    label: 'GitHub',
    value: 'github.com/SihangYu7',
    href: 'https://github.com/SihangYu7',
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/sihang-yu',
    href: 'https://www.linkedin.com/in/sihang-yu/',
  },
]

function App() {
  return (
    <div className="page">
      <header className="site-header">
        <div className="logo">{profile.name}</div>
        <nav className="nav">
          <a href="#intro">Intro</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section
          id="intro"
          className="hero section reveal"
          style={{ '--delay': '0.1s' }}
        >
          <div className="hero-content">
            <p className="eyebrow">Portfolio</p>
            <h1 className="hero-title">
              <span>{profile.intro.split('. ')[0]}.</span>
              <span>{profile.intro.split('. ').slice(1).join('. ')}</span>
            </h1>
            <div className="cta-row">
              <a className="button" href="#projects">
                View projects
              </a>
              <a className="button ghost" href="#contact">
                Contact me
              </a>
            </div>
            <div className="hero-meta">
              <div>
                <span className="label">Location</span>
                <span>{profile.location}</span>
              </div>
              <div>
                <span className="label">Focus</span>
                <span>Full-stack web apps, AI agents</span>
              </div>
            </div>
          </div>
          <div className="hero-card">
            <div className="hero-card-header">Currently</div>
            <ul>
              <li>
                Completing CS146S: The Modern Software Dev course (
                <a href="https://themodernsoftware.dev/" target="_blank" rel="noreferrer">
                  themodernsoftware.dev
                </a>
                ).
              </li>
              <li>
                Graduated from Aalto University Information Networks (MSc, with
                honors) on Dec 31, 2025: major in Software Engineering &amp;
                Architecture, minor in Computer Science.
              </li>
              <li>
                Thesis: &quot;Exploring Human-AI Interaction in Low-Code
                Development: Design and Evaluation of Interactive Prompt Guidance
                for Citizen Developers.&quot;
              </li>
              <li>Building full-stack projects and AI agents with clear docs.</li>
            </ul>
            <div className="hero-card-footer">
              <span>Updated: January 29, 2026</span>
            </div>
          </div>
        </section>

        <section id="projects" className="section reveal" style={{ '--delay': '0.2s' }}>
          <div className="section-header">
            <div>
              <p className="eyebrow">Projects</p>
              <h2>Deployed work, ready to explore</h2>
            </div>
          </div>

          <div className="projects-grid">
            {projects.map((project, index) => (
              <article
                key={project.title}
                className="project-card reveal"
                style={{ '--delay': `${0.3 + index * 0.1}s` }}
              >
                <div className="project-top">
                  <h3>{project.title}</h3>
                  <span className="status">Live</span>
                </div>
                <p>{project.summary}</p>
                <div className="tag-row">
                  {project.stack.map((item) => (
                    <span className="tag" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
                <div className="card-actions">
                  <a
                    className="button small"
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Live demo
                  </a>
                  <a
                    className="button small ghost"
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Repo
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="section reveal" style={{ '--delay': '0.3s' }}>
          <div className="section-header">
            <div>
              <p className="eyebrow">Skills</p>
              <h2>Skills</h2>
            </div>
          </div>

          <div className="skills-grid">
            {skills.map((group) => (
              <div className="skills-card" key={group.title}>
                <h3>{group.title}</h3>
                <div className="tag-row">
                  {group.items.map((item) => (
                    <span className="tag" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="section reveal" style={{ '--delay': '0.4s' }}>
          <div className="section-header">
            <div>
              <p className="eyebrow">Contact</p>
              <h2>Let&apos;s connect</h2>
            </div>
          </div>

          <div className="contact-grid">
            <div className="contact-card">
              <h3>Quick details</h3>
              <div className="contact-items">
                {contactLinks.map((item) => (
                  <a
                    key={item.label}
                    className="contact-item"
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span className="label">{item.label}</span>
                    <span>{item.value}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>© 2026 {profile.name}. All projects linked above.</span>
      </footer>
    </div>
  )
}

export default App
