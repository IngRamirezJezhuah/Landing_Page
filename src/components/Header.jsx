import { useState, useEffect, useCallback } from "react";
import Button from "./ui/Button";

const NAV_ITEMS = [
  { label: "Servicios", href: "#servicios" },
  { label: "Proceso", href: "#proceso" },
  { label: "Portafolio", href: "#portafolio" },
  { label: "Contacto", href: "#contacto" },
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("inicio");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);

      const sections = ["inicio", "servicios", "proceso", "portafolio", "contacto"];
      let current = "inicio";
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) current = id;
      }
      setActiveSection(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    if (menuOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <header
        className={[
          "site-header",
          scrolled ? "site-header--scrolled" : "",
        ].join(" ")}
        id="inicio"
      >
        <div className="container header-row">
          {/* Brand */}
          <a className="brand" href="#inicio" onClick={close}>
            <span className="brand-icon" aria-hidden="true">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <rect width="28" height="28" rx="8" fill="var(--brand)" />
                <path
                  d="M7 10h14M7 14h9M7 18h12"
                  stroke="#f2f8f4"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span>
              DJxs4n<span className="brand-corp">.Corp</span>
            </span>
            <span className="brand-badge">S.A. de C.V.</span>
          </a>

          {/* Desktop nav */}
          <nav className="nav-links" aria-label="Navegación principal">
            {NAV_ITEMS.map(({ label, href }) => {
              const id = href.replace("#", "");
              return (
                <a
                  key={href}
                  href={href}
                  className={activeSection === id ? "nav-link--active" : ""}
                >
                  {label}
                </a>
              );
            })}
          </nav>

          {/* Right side */}
          <div className="header-actions">
            <a className="header-phone" href="tel:+525500000000" aria-label="Llamar">
              <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                <path
                  d="M3 3.5C3 2.67 3.67 2 4.5 2h2.09c.37 0 .7.25.8.61l.93 3.1a.83.83 0 0 1-.22.84L6.66 7.94A12.07 12.07 0 0 0 12.06 13.34l1.39-1.44a.83.83 0 0 1 .84-.22l3.1.93c.36.1.61.43.61.8V15.5A2.5 2.5 0 0 1 15.5 18C8.05 18 2 11.95 2 4.5A1.5 1.5 0 0 1 3 3.5Z"
                  stroke="var(--brand-2)"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Contactar</span>
            </a>
            <Button href="#contacto" variant="ghost">
              Agenda una demo
            </Button>
            <button
              className={`hamburger${menuOpen ? " hamburger--open" : ""}`}
              aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((o) => !o)}
            >
              <span className="hamburger-line" />
              <span className="hamburger-line" />
              <span className="hamburger-line" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile nav drawer */}
      <div
        className={`mobile-nav${menuOpen ? " mobile-nav--open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <nav aria-label="Menú móvil">
          {NAV_ITEMS.map(({ label, href }) => (
            <a key={href} href={href} className="mobile-nav-link" onClick={close}>
              {label}
            </a>
          ))}
        </nav>
        <div className="mobile-nav-footer">
          <Button href="#contacto" variant="primary">
            Agenda una demo
          </Button>
          <p>
            <a href="tel:+525500000000">+52 55 0000 0000</a>
          </p>
        </div>
      </div>

      {menuOpen && (
        <div className="nav-overlay" aria-hidden="true" onClick={close} />
      )}
    </>
  );
}

export default Header;
