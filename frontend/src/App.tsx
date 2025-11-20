import './App.css'
import { ContactForm } from './components/ContactForm'
import { Hero } from './components/Hero'
import { ProjectCard } from './components/ProjectCard'
import { ResumeCard } from './components/ResumeCard'
import { SectionHeading } from './components/SectionHeading'
import { projects } from './data/projects'

function App() {
  const contactEndpoint = import.meta.env.VITE_CONTACT_ENDPOINT ?? ''
  const resumeUrl = import.meta.env.VITE_RESUME_URL ?? ''

  const projectsHeadingId = 'projects-heading'
  const resumeHeadingId = 'resume-heading'
  const contactHeadingId = 'contact-heading'

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <main id="main-content" tabIndex={-1}>
        <Hero />

        <section id="projects" className="section" aria-labelledby={projectsHeadingId}>
          <SectionHeading
            id={projectsHeadingId}
            kicker="Lorem ipsum"
            title="Dolor sit amet consectetur adipiscing elit"
            subtitle="Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua fermentum porta."
          />
          <div className="projects-grid">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </section>

        <section id="resume" className="section" aria-labelledby={resumeHeadingId}>
          <SectionHeading
            id={resumeHeadingId}
            kicker="Résumé"
            title="Praesent vitae lorem eget sapien"
            subtitle="Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae."
          />
          <ResumeCard resumeUrl={resumeUrl} />
        </section>

        <section id="contact" className="section" aria-labelledby={contactHeadingId}>
          <SectionHeading
            id={contactHeadingId}
            kicker="Contact"
            title="Nunc quis lorem eu sapien vehicula ultrices"
            subtitle="Aliquam erat volutpat. Pellentesque habitant morbi tristique senectus et netus."
          />
          <ContactForm endpoint={contactEndpoint} />
        </section>
      </main>

      <footer className="site-footer" role="contentinfo">
        <p>Lorem ipsum dolor sit amet consectetur.</p>
        <nav aria-label="Auxiliary links">
          <div className="footer-links">
            <a href="mailto:hello@yourdomain.dev">Lorem</a>
            <a href="https://github.com/yourname" target="_blank" rel="noreferrer">
              Ipsum
            </a>
            <a href="https://www.linkedin.com/in/yourname" target="_blank" rel="noreferrer">
              Dolor
            </a>
          </div>
        </nav>
      </footer>
    </div>
  )
}

export default App
