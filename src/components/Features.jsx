import FeatureCard from "./FeatureCard";

function Features({ items }) {
  return (
    <section className="features-section" id="servicios">
      <div className="container">
        <p className="eyebrow">Componentes base</p>
        <h2>Una estructura simple para que escales tu landing sin caos</h2>
        <div className="features-grid">
          {items.map((feature) => (
            <FeatureCard
              key={feature.title}
              title={feature.title}
              description={feature.description}
              tag={feature.tag}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;
