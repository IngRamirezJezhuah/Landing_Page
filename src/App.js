import Header from "./components/Header";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Portfolio from "./components/Portfolio";
import Cta from "./components/Cta";
import Footer from "./components/Footer";

const featureList = [
  {
    title: "Diseno estrategico",
    description:
      "Transformamos ideas en propuestas visuales claras para que tu marca se vea profesional desde el dia uno.",
    tag: "Branding"
  },
  {
    title: "Desarrollo rapido",
    description:
      "Construimos experiencias digitales optimizadas para convertir visitas en clientes en pocas semanas.",
    tag: "Web"
  },
  {
    title: "Acompañamiento continuo",
    description:
      "No entregamos y desaparecemos: medimos resultados y mejoramos la experiencia de forma constante.",
    tag: "Growth"
  }
];

function App() {
  return (
    <div className="app-shell">
      <Header />
      <main>
        <Hero />
        <Features items={featureList} />
        <Portfolio />
        <Cta />
      </main>
      <Footer />
    </div>
  );
}

export default App;
