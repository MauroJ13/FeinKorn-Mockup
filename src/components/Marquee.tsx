const words = ['Sauerteig', 'Single Origin', 'Regionales Mehl', 'Hausgemacht', 'Saisonal', 'Frisch ab 06:30']

export function Marquee() {
  const row = [...words, ...words]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {row.map((word, i) => (
          <span key={i}>
            {word}
            <i>✦</i>
          </span>
        ))}
      </div>
    </div>
  )
}
