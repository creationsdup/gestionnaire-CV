interface PlaceholderPageProps {
  title: string
  sub: string
}

export function PlaceholderPage({ title, sub }: PlaceholderPageProps) {
  return (
    <div>
      <div className="topbar">
        <div>
          <h1>{title}</h1>
          <div className="sub">{sub}</div>
        </div>
      </div>
      <div className="ph" style={{ height: 400, fontSize: 13 }}>
        Bientôt disponible
      </div>
    </div>
  )
}
