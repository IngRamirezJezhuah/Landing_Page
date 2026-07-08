import { useState, useEffect, useCallback, useRef } from "react";

const PROJECTS = [
  {
    id: 1,
    title: "CleanTech – Landing Page",
    category: "Landing Page",
    description:
      "Página de presentación para startup de tecnología limpia. CTA optimizado para captar leads desde el primer scroll y diseño 100% responsive.",
    tech: ["React", "CSS Grid", "Conversion"],
    year: "2024",
    bgGradient: "linear-gradient(135deg, #c8e6c9 0%, #e8f5e9 100%)",
    accentColor: "#1f5d49",
    icon: "web",
  },
  {
    id: 2,
    title: "App Móvil – Esquemático UX",
    category: "Esquemático",
    description:
      "Wireframes de alta fidelidad y mapa de flujos para aplicación móvil de gestión de proyectos ágiles.",
    tech: ["Figma", "User Flows", "Wireframe"],
    year: "2024",
    bgGradient: "linear-gradient(135deg, #b2dfdb 0%, #e0f7fa 100%)",
    accentColor: "#004d40",
    icon: "schematic",
  },
  {
    id: 3,
    title: "Moda Sustentable – E-commerce",
    category: "E-commerce",
    description:
      "Tienda en línea con catálogo dinámico, carrito persistente y pasarela de pagos integrada.",
    tech: ["Next.js", "Stripe", "Headless CMS"],
    year: "2025",
    bgGradient: "linear-gradient(135deg, #dcedc8 0%, #f9fbe7 100%)",
    accentColor: "#2e7d32",
    icon: "shop",
  },
  {
    id: 4,
    title: "Dashboard BI – Arquitectura",
    category: "Esquemático",
    description:
      "Esquema de componentes y flujo de datos para dashboard de inteligencia de negocios en tiempo real.",
    tech: ["Prototype", "Chart Flows", "Architecture"],
    year: "2025",
    bgGradient: "linear-gradient(135deg, #b2ebf2 0%, #e0f2f1 100%)",
    accentColor: "#006064",
    icon: "dashboard",
  },
  {
    id: 5,
    title: "EduFlow – Plataforma SaaS",
    category: "App Web",
    description:
      "Plataforma educativa con módulos de cursos, autenticación JWT y seguimiento de progreso en tiempo real.",
    tech: ["React", "Node.js", "PostgreSQL"],
    year: "2025",
    bgGradient: "linear-gradient(135deg, #ccff90 0%, #f1f8e9 100%)",
    accentColor: "#1b5e20",
    icon: "saas",
  },
  {
    id: 6,
    title: "LexBrand – Identidad Visual",
    category: "Branding",
    description:
      "Identidad de marca completa para consultora legal: logo, paleta tipográfica y guía de estilo corporativo.",
    tech: ["Identidad", "Tipografía", "Guía de Marca"],
    year: "2024",
    bgGradient: "linear-gradient(135deg, #dce8d8 0%, #f2f5ef 100%)",
    accentColor: "#33691e",
    icon: "brand",
  },
];

const CATEGORY_COLORS = {
  "Landing Page": { bg: "rgba(31,93,73,0.12)", color: "#1f5d49" },
  Esquemático: { bg: "rgba(0,77,64,0.12)", color: "#004d40" },
  "E-commerce": { bg: "rgba(46,125,50,0.12)", color: "#2e7d32" },
  "App Web": { bg: "rgba(27,94,32,0.12)", color: "#1b5e20" },
  Branding: { bg: "rgba(51,105,30,0.12)", color: "#33691e" },
};

function ProjectIcon({ type, color }) {
  const stroke = color;
  const fill = "none";
  const props = { width: 48, height: 48, viewBox: "0 0 48 48", fill, stroke, strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" };

  if (type === "web")
    return (
      <svg {...props}>
        <rect x="4" y="8" width="40" height="32" rx="4" />
        <path d="M4 16h40" />
        <circle cx="11" cy="12" r="1.5" fill={stroke} stroke="none" />
        <circle cx="17" cy="12" r="1.5" fill={stroke} stroke="none" />
        <circle cx="23" cy="12" r="1.5" fill={stroke} stroke="none" />
        <rect x="10" y="22" width="28" height="3" rx="1.5" opacity=".4" fill={stroke} stroke="none" />
        <rect x="10" y="29" width="20" height="3" rx="1.5" opacity=".3" fill={stroke} stroke="none" />
      </svg>
    );

  if (type === "schematic")
    return (
      <svg {...props}>
        <rect x="6" y="6" width="16" height="12" rx="2" />
        <rect x="26" y="6" width="16" height="12" rx="2" />
        <rect x="16" y="28" width="16" height="12" rx="2" />
        <path d="M14 12h6M34 18v5M24 28v-5M14 18v5M24 23H14" />
      </svg>
    );

  if (type === "shop")
    return (
      <svg {...props}>
        <path d="M6 8h36l-4 16H10L6 8Z" />
        <path d="M10 24l-2 10h32l-2-10" />
        <path d="M16 8l2-4h12l2 4" />
        <circle cx="18" cy="38" r="2" fill={stroke} stroke="none" />
        <circle cx="30" cy="38" r="2" fill={stroke} stroke="none" />
      </svg>
    );

  if (type === "dashboard")
    return (
      <svg {...props}>
        <rect x="4" y="4" width="18" height="20" rx="3" />
        <rect x="26" y="4" width="18" height="9" rx="3" />
        <rect x="26" y="17" width="18" height="11" rx="3" />
        <rect x="4" y="28" width="40" height="16" rx="3" />
        <path d="M10 36l6-5 5 3 6-6 5 4" />
      </svg>
    );

  if (type === "saas")
    return (
      <svg {...props}>
        <circle cx="24" cy="24" r="18" />
        <path d="M6 24h36M24 6C18 12 16 18 16 24s2 12 8 18M24 6c6 6 8 12 8 18s-2 12-8 18" />
      </svg>
    );

  // brand
  return (
    <svg {...props}>
      <circle cx="24" cy="20" r="10" />
      <path d="M10 42c0-7.73 6.27-14 14-14s14 6.27 14 14" />
      <path d="M24 10v2M24 28v2M14 20h-2M36 20h-2" opacity=".5" />
    </svg>
  );
}

function getCardClass(index, current, total) {
  const diff = ((index - current) % total + total) % total;
  if (diff === 0) return "pcard--active";
  if (diff === 1 || diff === total - 1) {
    return diff === 1 ? "pcard--next" : "pcard--prev";
  }
  return "pcard--hidden";
}

export default function Portfolio() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef(null);

  const total = PROJECTS.length;

  const go = useCallback(
    (dir) => setCurrent((c) => ((c + dir) % total + total) % total),
    [total]
  );

  const startTimer = useCallback(() => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      if (!paused) setCurrent((c) => (c + 1) % total);
    }, 4500);
  }, [paused, total]);

  useEffect(() => {
    startTimer();
    return () => clearInterval(timerRef.current);
  }, [startTimer]);

  const handleNav = (dir) => {
    go(dir);
    startTimer();
  };

  return (
    <section
      className="portfolio-section"
      id="portafolio"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="container">
        <p className="eyebrow">Trabajos realizados</p>
        <div className="portfolio-header">
          <h2>Proyectos y esquemáticos recientes</h2>
          <div className="portfolio-controls">
            <button
              className="pctrl-btn"
              aria-label="Anterior"
              onClick={() => handleNav(-1)}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M13 4l-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              className="pctrl-btn"
              aria-label="Siguiente"
              onClick={() => handleNav(1)}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M7 4l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>

        {/* Carousel stage */}
        <div className="carousel-stage" aria-live="polite">
          {PROJECTS.map((project, i) => {
            const posClass = getCardClass(i, current, total);
            const catStyle = CATEGORY_COLORS[project.category] || {};
            return (
              <article
                key={project.id}
                className={`pcard ${posClass}`}
                aria-hidden={posClass === "pcard--hidden"}
                onClick={() => posClass !== "pcard--active" && setCurrent(i)}
              >
                {/* Visual thumbnail */}
                <div
                  className="pcard-thumb"
                  style={{ background: project.bgGradient }}
                  aria-hidden="true"
                >
                  <div
                    className="pcard-thumb-icon"
                    style={{ color: project.accentColor }}
                  >
                    <ProjectIcon type={project.icon} color={project.accentColor} />
                  </div>
                  <div
                    className="pcard-thumb-grid"
                    style={{ borderColor: project.accentColor }}
                  />
                </div>

                {/* Card body */}
                <div className="pcard-body">
                  <div className="pcard-meta">
                    <span
                      className="pcard-category"
                      style={{
                        background: catStyle.bg,
                        color: catStyle.color,
                      }}
                    >
                      {project.category}
                    </span>
                    <span className="pcard-year">{project.year}</span>
                  </div>

                  <h3 className="pcard-title">{project.title}</h3>
                  <p className="pcard-desc">{project.description}</p>

                  <ul className="pcard-tech" aria-label="Tecnologías">
                    {project.tech.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>

        {/* Dots */}
        <div className="carousel-dots" role="tablist" aria-label="Seleccionar proyecto">
          {PROJECTS.map((p, i) => (
            <button
              key={p.id}
              role="tab"
              aria-selected={i === current}
              aria-label={`Ir a ${p.title}`}
              className={`carousel-dot${i === current ? " carousel-dot--active" : ""}`}
              onClick={() => { setCurrent(i); startTimer(); }}
            />
          ))}
        </div>

        {/* Progress bar */}
        <div className="carousel-progress" aria-hidden="true">
          <div
            className="carousel-progress-bar"
            key={current}
            style={{ animationPlayState: paused ? "paused" : "running" }}
          />
        </div>
      </div>
    </section>
  );
}
