import { useEffect, useState } from "react";

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M20.52 3.48A11.87 11.87 0 0 0 12.05 0 11.93 11.93 0 0 0 0 12a11.8 11.8 0 0 0 1.62 6L0 24l6.2-1.62A11.93 11.93 0 0 0 12.05 24 11.93 11.93 0 0 0 24 12a11.87 11.87 0 0 0-3.48-8.52ZM12.05 22a9.93 9.93 0 0 1-5.05-1.4l-.36-.22l-3.68.96l.98-3.58l-.23-.37A9.92 9.92 0 1 1 22 12a9.95 9.95 0 0 1-9.95 10Zm5.7-7.47c-.31-.15-1.85-.91-2.14-1.02s-.5-.15-.72.15s-.83 1.02-1 1.24s-.37.23-.68.08a8.13 8.13 0 0 1-2.38-1.47a9 9 0 0 1-1.66-2.06c-.17-.31 0-.47.13-.62s.31-.37.46-.56s.21-.31.31-.52s.05-.39-.02-.55s-.71-1.72-.98-2.36s-.53-.55-.72-.56h-.61a1.18 1.18 0 0 0-.85.4a3.59 3.59 0 0 0-1.13 2.67a6.25 6.25 0 0 0 1.31 3.34a14.24 14.24 0 0 0 5.47 4.86a18.75 18.75 0 0 0 1.86.69a4.48 4.48 0 0 0 2 .13a3.27 3.27 0 0 0 2.14-1.51a2.72 2.72 0 0 0 .19-1.51c-.08-.15-.29-.23-.6-.38Z"
      />
    </svg>
  );
}

function App() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Efecto: navbar se encoge al hacer scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Cerrar menú al cambiar tamaño a desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 900) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <div>
      {/* NAVBAR */}
      <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="container nav-inner">
          <a className="brand" href="#hero" onClick={closeMenu}>
            <img src="/logo.png" alt="Logo Comunidad de Robótica" />
            <span>Comunidad de Robótica</span>
          </a>

          <button
            className="menu-toggle"
            aria-label="Abrir menú"
            aria-controls="primary-navigation"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            ☰
          </button>

          <ul
            id="primary-navigation"
            className={`nav-links ${open ? "active" : ""}`}
          >
            <li><a href="#about" onClick={closeMenu}>Quiénes somos</a></li>
            <li><a href="#projects" onClick={closeMenu}>Proyectos</a></li>
            <li><a href="#cta" onClick={closeMenu}>Únete</a></li>

            {/* WhatsApp dentro del menú (mobile) */}
            <li className="only-mobile">
              <a
                className="btn btn-whatsapp"
                href="https://chat.whatsapp.com/BY4GtEHZUOeGv0P2V1cAlC?mode=ems_copy_c"
                target="_blank" rel="noopener noreferrer"
                onClick={closeMenu}
              >
                <WhatsAppIcon /> Únete al WhatsApp
              </a>
            </li>
          </ul>

          {/* CTA WhatsApp (desktop) */}
          <a
            className="btn btn-whatsapp nav-cta"
            href="https://chat.whatsapp.com/BY4GtEHZUOeGv0P2V1cAlC?mode=ems_copy_c"
            target="_blank" rel="noopener noreferrer"
          >
            <WhatsAppIcon /> WhatsApp
          </a>
        </div>

        <div className="nav-accent" />
      </nav>

      {/* HERO */}
      <section id="hero" className="hero section">
        <div className="container hero-grid">
          <div className="hero-copy reveal">
            <h1>
              Construimos robots.<br />
              <span className="gradient-text">Construimos futuro.</span>
            </h1>
            <p>
              Una comunidad para aprender, diseñar y competir en robótica.
              Talleres, mentorías y proyectos reales para todas las edades.
            </p>

            <div className="hero-ctas">
              <a className="btn btn-primary" href="#cta">Únete ahora</a>
              <a className="btn btn-outline" href="#projects">Ver proyectos</a>
              <a
                className="btn btn-whatsapp"
                href="https://chat.whatsapp.com/BY4GtEHZUOeGv0P2V1cAlC?mode=ems_copy_c"
                target="_blank" rel="noopener noreferrer"
              >
                <WhatsAppIcon /> WhatsApp
              </a>
            </div>

            <ul className="stats">
              <li><strong>120+</strong><span>Miembros</span></li>
              <li><strong>35</strong><span>Proyectos</span></li>
              <li><strong>18</strong><span>Eventos/año</span></li>
            </ul>
          </div>

          <div className="hero-art reveal" aria-hidden="true">
            {/* “Arte” geométrico simple sin dependencias */}
            <div className="orb orb-1" />
            <div className="orb orb-2" />
            <div className="gridlines" />
          </div>
        </div>
      </section>

      {/* QUIÉNES SOMOS */}
      <section id="about" className="about section">
        <div className="container narrow reveal">
          <h2>¿Quiénes somos?</h2>
          <p className="lede">
            Somos una comunidad abierta que impulsa el aprendizaje práctico de
            la robótica con enfoque en diseño, electrónica y programación.
            Organizamos <strong>talleres</strong>, <strong>retos</strong> y
            <strong> competencias</strong> para que puedas construir y mostrar tus ideas.
          </p>

          <div className="features">
            <article className="feature">
              <div className="fi">🔧</div>
              <h3>Hands-on</h3>
              <p>Aprendizaje construyendo: desde seguidor de línea hasta brazos robóticos.</p>
            </article>
            <article className="feature">
              <div className="fi">👥</div>
              <h3>Mentorías</h3>
              <p>Acompañamiento de miembros con experiencia en hardware y software.</p>
            </article>
            <article className="feature">
              <div className="fi">🏁</div>
              <h3>Competencias</h3>
              <p>Eventos internos y externos para poner a prueba tus diseños.</p>
            </article>
          </div>
        </div>
      </section>

      {/* PROYECTOS */}
      <section id="projects" className="projects section">
        <div className="container">
          <div className="section-head reveal">
            <h2>Proyectos destacados</h2>
            <p className="muted">
              Una muestra de lo que construimos juntos en la comunidad.
            </p>
          </div>

          <div className="project-grid">
            <article className="card reveal">
              <div className="card-accent" />
              <h3>Robot Seguidor de Línea</h3>
              <p>Calibración de sensores IR, control PID y optimización de chasis.</p>
              <div className="tags"><span>Electrónica</span><span>Control</span></div>
            </article>

            <article className="card reveal">
              <div className="card-accent" />
              <h3>Brazo Robótico</h3>
              <p>Cinemática básica, servomotores y control por joystick o microcontrolador.</p>
              <div className="tags"><span>Mecánica</span><span>Programación</span></div>
            </article>

            <article className="card reveal">
              <div className="card-accent" />
              <h3>Dron Autónomo</h3>
              <p>Navegación con sensores, waypoint planning y vuelo estable.</p>
              <div className="tags"><span>Sensores</span><span>Algoritmos</span></div>
            </article>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="cta section">
        <div className="container cta-inner reveal">
          <h2>¿Listo para unirte?</h2>
          <p className="lede">
            Súmate y recibe noticias de talleres, retos y competencias. ¡Te esperamos!
          </p>
        <a
          className="btn btn-primary btn-lg"
          href="https://chat.whatsapp.com/BY4GtEHZUOeGv0P2V1cAlC?mode=ems_copy_c"
          target="_blank" rel="noopener noreferrer"
        >
          <WhatsAppIcon /> Quiero participar
        </a>
        </div>
        <div className="cta-bg" aria-hidden="true" />
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container footer-inner">
          <a className="brand small" href="#hero">
            <img src="/logo.png" alt="Logo Comunidad de Robótica" />
            <span>Comunidad de Robótica</span>
          </a>
          <ul className="social">
            <li><a href="#" aria-label="Discord">💬</a></li>
            <li><a href="#" aria-label="YouTube">▶️</a></li>
            <li><a href="#" aria-label="Instagram">📷</a></li>
          </ul>
          <p className="legal">© 2025 Comunidad de Robótica · Todos los derechos reservados</p>
        </div>
      </footer>

      {/* FAB WhatsApp */}
      <a
        className="fab-whatsapp"
        href="https://chat.whatsapp.com/BY4GtEHZUOeGv0P2V1cAlC?mode=ems_copy_c"
        target="_blank" rel="noopener noreferrer"
        aria-label="Abrir grupo de WhatsApp"
      >
        <WhatsAppIcon />
      </a>
    </div>
  );
}

export default App;
