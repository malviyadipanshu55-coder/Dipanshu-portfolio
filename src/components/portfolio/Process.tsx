const steps = [
  ["01", "Listen", "We start with a conversation. I get to know your goals, your people, and what success really means."],
  ["02", "Explore", "Together, we frame the opportunity, uncover insights, and find a direction worth pursuing."],
  ["03", "Make", "I turn the strategy into flows, prototypes, and a visual language that feels right."],
  ["04", "Learn", "We put the work in front of people, learn from what happens, and make it better."],
];

export function Process() {
  return (
    <section className="process section-wrap section-pad">
      <div className="section-heading">
        <div className="section-label mono"><span>06</span> A good process</div>
        <p>Clear steps, open collaboration, and room to follow the interesting questions.</p>
      </div>
      <div className="process-grid">
        {steps.map(([number, title, description]) => (
          <article className="process-step" key={number}>
            <span className="process-number mono">{number}</span>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
