import type { Project } from '../data/projects'

interface ProjectCardProps {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  const headingId = `${project.slug}-title`

  return (
    <article className="project-card" id={project.slug} aria-labelledby={headingId}>
      <div className="project-media-grid">
        {project.media.map((media, index) => {
          const key = `${project.slug}-media-${index}`
          if (media.type === 'video') {
            return (
              <figure key={key}>
                <video
                  className="project-media"
                  poster={media.poster}
                  controls
                  muted
                  loop
                  playsInline
                  preload="none"
                  aria-label={media.alt}
                >
                  <source src={media.src} type="video/mp4" />
                  Sorry, your browser does not support embedded videos.
                </video>
                <figcaption className="sr-only">{media.alt}</figcaption>
              </figure>
            )
          }

          return (
            <figure key={key}>
              <img className="project-media" src={media.src} alt={media.alt} loading="lazy" />
            </figure>
          )
        })}
      </div>

      <div className="project-copy">
        <p className="project-kicker">{project.slug.replace(/-/g, ' ')}</p>
        <h3 id={headingId}>{project.title}</h3>
        <p className="project-summary">{project.summary}</p>

        <div className="project-detail">
          <span>Problem</span>
          <p>{project.problem}</p>
        </div>
        <div className="project-detail">
          <span>Solution</span>
          <p>{project.solution}</p>
        </div>

        <ul className="tag-list" aria-label="Technologies used">
          {project.tech.map((tech) => (
            <li key={`${project.slug}-${tech}`}>{tech}</li>
          ))}
        </ul>

        <ul className="project-links">
          {project.links.map((link) => (
            <li key={link.href}>
              <a href={link.href} target="_blank" rel="noreferrer" className="btn ghost">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}
