const services = [
  ["01", "Product discovery", "Finding the right problem before designing the right solution."],
  ["02", "UX & interface design", "Creating intuitive flows and purposeful, polished interfaces."],
  ["03", "Design systems", "Building flexible foundations that help products grow with confidence."],
  ["04", "Prototyping & testing", "Making ideas tangible, then learning what works with real people."],
];

export function Services() {
  return (
    <section className="services section-wrap section-pad" id="services">
      <div className="section-heading">
        <div className="section-label mono"><span>05</span> How I can help</div>
        <h2>From the first <em>what if</em><br />to the final little detail.</h2>
      </div>
      <div className="service-list">
        {services.map(([number, title, description]) => (
          <article className="service-item" key={number}>
            <span className="service-number mono">{number}</span>
            <h3>{title}</h3>
            <p>{description}</p>
            <span className="service-plus" aria-hidden="true">↗</span>
          </article>
        ))}
      </div>
    </section>
  );
}
