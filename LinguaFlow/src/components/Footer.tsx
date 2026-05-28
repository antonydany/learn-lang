export function Footer() {
  return (
    <footer className="footer" id="main-footer" role="contentinfo">
      <div className="footer__inner">
        <div className="footer__brand">
          <span className="footer__logo" aria-hidden="true">語</span>
          <p className="footer__tagline">Aprendizaje profundo, un carácter a la vez.</p>
        </div>
        <nav className="footer__nav" aria-label="Enlaces del pie de página">
          <div className="footer__nav-group">
            <p className="footer__nav-title">Producto</p>
            <ul>
              <li><a href="/" className="footer__link">Inicio</a></li>
            </ul>
          </div>
          <div className="footer__nav-group">
            <p className="footer__nav-title">Recursos</p>
            <ul>
              <li><a href="/" className="footer__link">Idiomas</a></li>
            </ul>
          </div>
          <div className="footer__nav-group">
            <p className="footer__nav-title">Legal</p>
            <ul>
              <li><a href="/" className="footer__link">Privacidad</a></li>
              <li><a href="/" className="footer__link">Términos</a></li>
            </ul>
          </div>
        </nav>
      </div>
      <div className="footer__bottom">
        <p className="footer__copy">&copy; {new Date().getFullYear()} LinguaFlow. MIT License.</p>
      </div>
    </footer>
  )
}
