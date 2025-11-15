// components/Skills.tsx
const skillGroups = [
  {
    title: "Core Web Technologies",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "TypeScript"
    ],
  },
  {
    title: "Frontend Frameworks",
    items: [
      "React",
      "Next.js",
      "Redux Toolkit",
      "Context API",
      "Zustand"
    ],
  },
  {
    title: "UI Frameworks & Design",
    items: [
      "Bootstrap",
      "Material UI",
      "Responsive Design",
      "Component Architecture",
      "Cross-Browser Compatibility"
    ],
  },
  {
    title: "Tools & Workflow",
    items: [
      "Git & GitHub",
      "Azure DevOps",
      "NPM / Yarn",
      "REST APIs",
      "Webpack",
      "Vite",
      "Babel"
    ],
  },
  {
    title: "Backend Technologies",
    items: [
      ".NET Core",
      "Node.js",
      "Express.js",
      "API Development"
    ],
  },
  {
    title: "Databases",
    items: [
      "MongoDB",
      "SQL Server",
      "Mongoose",
      "Basic CRUD Operations"
    ],
  },
  {
    title: "Performance",
    items: [
      "Performance Optimization",
      "Code Splitting",
      "Lazy Loading",
      "Memoization"
    ],
  }
];


export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <h2 className="section-title">Skills</h2>
        <p className="section-subtitle">
          Technologies and tools I use to build modern web applications.
        </p>

        <div className="grid">
          {skillGroups.map((group) => (
            <div key={group.title} className="card">
              <h3 className="card-title">{group.title}</h3>
              <ul className="chip-list">
                {group.items.map((item) => (
                  <li key={item} className="chip">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
