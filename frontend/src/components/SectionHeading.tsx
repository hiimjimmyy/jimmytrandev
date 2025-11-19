interface SectionHeadingProps {
  kicker: string
  title: string
  subtitle?: string
  id?: string
}

export function SectionHeading({ kicker, title, subtitle, id }: SectionHeadingProps) {
  return (
    <header className="section-heading">
      <p className="section-kicker">{kicker}</p>
      <h2 id={id}>{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </header>
  )
}
