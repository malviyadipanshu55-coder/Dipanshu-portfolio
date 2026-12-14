const skills = [
  "Product strategy",
  "UX research",
  "Interaction design",
  "UI systems",
  "Prototyping",
  "Design thinking",
  "Usability testing",
  "Figma",
];

export function Skills() {
  return (
    <section className="skills-band">
      <div className="section-wrap skills-inner">
        <div className="section-label mono"><span>02</span> What I bring</div>
        <div className="skill-list">
          {skills.map((skill, index) => (
            <span className="skill" key={skill}>
              {skill}{index < skills.length - 1 && <i aria-hidden="true">✳</i>}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
