// components/Experience.tsx
type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  location: string;
  points: string[];
};

const experiences: ExperienceItem[] = [

  {
    role: "Junior Frontend Developer",
    company: "Previous Company",
    period: "2023 – Present",
    location: "Coimbatore, India",
    points: [
      "Implemented reusable UI components and layouts.",
      "Fixed UI bugs and improved cross-browser compatibility.",
      "Collaborated in code reviews and followed Git workflow.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <h2 className="section-title">Experience</h2>
        <p className="section-subtitle">
          Professional experience working on real-world frontend applications.
        </p>

        <div className="timeline">
          {experiences.map((exp) => (
            <article key={exp.role + exp.company} className="timeline-item">
              <h3 className="timeline-role">{exp.role}</h3>
              <p className="timeline-company">
                {exp.company} · {exp.location}
              </p>
              <p className="timeline-period">{exp.period}</p>
              <ul className="timeline-points">
                {exp.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
