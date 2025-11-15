// components/Projects.tsx
type Project = {
  title: string;
  description: string;
  tech: string[];
  liveUrl?: string;
  githubUrl?: string;
};

const projects: Project[] = [
  {
    title: "React Todo App",
    description:
      "A simple yet powerful todo application with filtering, local storage, and responsive design.",
    tech: ["React", "TypeScript", "CSS"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "API-based Blog List",
    description:
      "Fetched posts from a public REST API and displayed them with pagination and search.",
    tech: ["React", "JavaScript", "REST API"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Portfolio Website",
    description:
      "This portfolio site built with Next.js and TypeScript to showcase my work and skills.",
    tech: ["Next.js", "TypeScript"],
    liveUrl: "#",
    githubUrl: "#",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section section-alt">
      <div className="container">
        <h2 className="section-title">Projects</h2>
        <p className="section-subtitle">
          A selection of projects that reflect my experience with React and frontend development.
        </p>

        <div className="grid">
          {projects.map((project) => (
            <article key={project.title} className="card">
              <h3 className="card-title">{project.title}</h3>
              <p className="card-text">{project.description}</p>
              <ul className="chip-list">
                {project.tech.map((t) => (
                  <li key={t} className="chip">
                    {t}
                  </li>
                ))}
              </ul>
              <div className="card-links">
                {project.liveUrl && project.liveUrl !== "#" && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="link"
                  >
                    Live Demo
                  </a>
                )}
                {project.githubUrl && project.githubUrl !== "#" && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="link"
                  >
                    GitHub
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
