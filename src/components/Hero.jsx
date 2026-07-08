import Button from "./ui/Button";

function Hero() {
    return (
        <section className="hero-section" id="proceso">
        <div className="container hero-grid">
            <div>
            <p className="eyebrow">Ing Ramirez Jezhuah</p>
            <p className="eyebrow">Presentacion que vende</p>
            <h1>
                Lanza tu idea con una landing page clara, moderna y enfocada en
                conversion.
            </h1>
            <p className="hero-copy">
                Diseñamos una experiencia de presentacion para explicar tu propuesta,
                ganar confianza y captar clientes desde la primera visita.
            </p>
            <div className="hero-actions">
                <Button href="#contacto">Comenzar ahora</Button>
                <Button href="#servicios" variant="ghost">
                Ver servicios
                </Button>
            </div>
            </div>
            <aside className="hero-card" aria-label="Resumen de resultados">
            <p>+42% conversion promedio</p>
            <p>Tiempo de entrega: 10 dias</p>
            <p>Soporte post-lanzamiento</p>
            <p>Arquitectura lista para escalar</p>
            </aside>
        </div>
        </section>
    );
}

export default Hero;
