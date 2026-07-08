import Button from "./ui/Button";

function Header() {
  return (
    <header className="site-header" id="inicio">
      <div className="container header-row">
        <a className="brand" href="#inicio">
          Nova Studio
        </a>
        <nav className="nav-links" aria-label="Navegacion principal">
          <a href="#servicios">Servicios</a>
          <a href="#proceso">Proceso</a>
          <a href="#contacto">Contacto</a>
        </nav>
        <Button href="#contacto" variant="ghost">
          Agenda una demo
        </Button>
      </div>
    </header>
  );
}

export default Header;
