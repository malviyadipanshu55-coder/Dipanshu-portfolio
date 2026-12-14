const projects = [
  {
    number: "01",
    title: "Making money feel simpler",
    type: "Fintech · Product design",
    className: "project-art project-art-one",
    mark: "m",
    caption: "A clearer way to move forward",
  },
  {
    number: "02",
    title: "A little more room to grow",
    type: "Wellness · Mobile app",
    className: "project-art project-art-two",
    mark: "bloom",
    caption: "Small steps, brighter days",
  },
  {
    number: "03",
    title: "Better things, made together",
    type: "Community · Brand & digital",
    className: "project-art project-art-three",
    mark: "COMMON",
    caption: "Find your people",
  },
];

export function Projects() {
  return (
    <section className="projects section-wrap section-pad" id="work">
      <div className="section-heading">
        <div className="section-label mono"><span>04</span> Selected work</div>
        <p>A few things I’ve helped bring into the world.</p>
      </div>
      <div className="project-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <div className={project.className}>
              <span className="project-number mono">{project.number}</span>
              <span className="project-mark">{project.mark}</span>
              <span className="project-caption">{project.caption}</span>
              <span className="project-open" aria-hidden="true">↗</span>
            </div>
            <div className="project-meta">
              <h3>{project.title}</h3>
              <span>{project.type}</span>
            </div>
          </article>
        ))}
      </div>
      <p className="project-note mono">PROJECT CONCEPTS SHOWN FOR DIRECTIONAL PURPOSES</p>
    </section>
  );
}
