import Button from "./ui/Button";

function Cta() {
  return (
    <section className="cta-section" id="contacto">
      <div className="container cta-box">
        <div>
          <p className="eyebrow">Siguiente paso</p>
          <h2>Tu landing lista para presentar en menos de dos semanas.</h2>
          <p>
            Te ayudamos a definir mensaje, diseno y contenido para que tu pagina
            sea una herramienta real de ventas.
          </p>
        </div>
        <Button href="mailto:hola@novastudio.com">Escribenos ahora</Button>
      </div>
    </section>
  );
}

export default Cta;
