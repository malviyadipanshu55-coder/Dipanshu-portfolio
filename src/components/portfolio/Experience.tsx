const experience = [
  {
    years: "2023 — Now",
    role: "Independent Product Designer",
    place: "Freelance · Indore, India",
    detail: "Helping early-stage teams take thoughtful digital products from idea to launch.",
  },
  {
    years: "2021 — 2023",
    role: "UI/UX Designer",
    place: "Digital product studio",
    detail: "Led UX and interface design across web and mobile experiences for growing brands.",
  },
  {
    years: "2019 — 2021",
    role: "Visual & Interaction Designer",
    place: "Design & technology",
    detail: "Built a foundation in visual systems, prototyping, and designing for real people.",
  },
];

export function Experience() {
  return (
    <section className="experience section-wrap section-pad">
      <div className="section-label mono"><span>03</span> The path so far</div>
      <div className="experience-list">
        {experience.map((item) => (
          <article className="experience-item" key={item.years}>
            <span className="experience-years mono">{item.years}</span>
            <div>
              <h3>{item.role}</h3>
              <p className="experience-place">{item.place}</p>
              <p className="experience-detail">{item.detail}</p>
            </div>
            <span className="experience-arrow" aria-hidden="true">↗</span>
          </article>
        ))}
      </div>
    </section>
  );
}
