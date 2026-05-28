interface HeroProps {
  onUpload: () => void
}

export function Hero({ onUpload }: HeroProps) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__bg-art" aria-hidden="true">
        <svg className="hero__bg-svg" viewBox="0 0 800 500" style={{ width: '100%', height: '100%', position: 'absolute' }}>
          <text x="60" y="180" className="hero__bg-char" opacity="0.06">語</text>
          <text x="300" y="120" className="hero__bg-char" opacity="0.04">学</text>
          <text x="550" y="300" className="hero__bg-char" opacity="0.07">文</text>
          <text x="150" y="400" className="hero__bg-char" opacity="0.05">愛</text>
        </svg>
      </div>

      <div className="hero__content">
        <span className="hero__eyebrow">Aprendizaje por inmersión</span>
        <h1 className="hero__title" id="hero-title">
          Tu frase,<br />
          <em>descompuesta al átomo.</em>
        </h1>
        <p className="hero__subtitle">
          Crea idiomas, sube lecciones en JSON y explora cada carácter: lecturas, variantes,
          etimología y pronunciación.
        </p>
        <div className="hero__cta-group">
          <button className="btn btn--primary btn--lg" onClick={onUpload}>
            Crear mi primer idioma
          </button>
        </div>
      </div>

      <div className="hero__floats" aria-hidden="true">
        <span className="hero__float hero__float--1" style={{ '--delay': '0s' } as React.CSSProperties}>我</span>
        <span className="hero__float hero__float--2" style={{ '--delay': '0.8s' } as React.CSSProperties}>爱</span>
        <span className="hero__float hero__float--3" style={{ '--delay': '1.6s' } as React.CSSProperties}>学</span>
        <span className="hero__float hero__float--4" style={{ '--delay': '2.4s' } as React.CSSProperties}>中</span>
        <span className="hero__float hero__float--5" style={{ '--delay': '3.2s' } as React.CSSProperties}>文</span>
      </div>
    </section>
  )
}
