interface ResumeCardProps {
  resumeUrl?: string
}

export function ResumeCard({ resumeUrl }: ResumeCardProps) {
  const hasResume = Boolean(resumeUrl)

  return (
    <div className="resume-card">
      <div>
        <p className="section-kicker">Résumé</p>
        <h3>Lorem ipsum dolor sit amet</h3>
        <p>
          Curabitur ultrices, nisl vel tristique feugiat, lorem augue tristique augue, id rutrum nunc mauris vitae
          mauris. Pellentesque habitant morbi tristique senectus et netus et malesuada fames.
        </p>
      </div>
      {hasResume ? (
        <a className="btn primary" href={resumeUrl} download>
          Lorem résumé
        </a>
      ) : (
        <p className="form-status idle">
          Lorem ipsum dolor sit amet consectetur.
        </p>
      )}
    </div>
  )
}
