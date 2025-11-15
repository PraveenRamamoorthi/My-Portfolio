// components/About.tsx
export default function About() {
  return (
    <section id="about" className="section section-alt">
      <div className="container about-grid">
        <div>
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">
            I’m a Frontend Developer with 2+ years of experience building fast, responsive, and accessible web applications. My core expertise includes HTML, CSS, JavaScript, React, and Next.js, with a strong focus on component-driven architecture and clean UI engineering.
          </p>
          <p className="about-text">
          I specialize in writing maintainable code, optimizing frontend performance, implementing reusable components, and integrating REST APIs efficiently. I am comfortable debugging UI issues, improving Lighthouse scores, and following modern best practices like code splitting, memoization, and state management patterns.
            I like working in teams where I can learn, share ideas, and ship
            features that solve real user problems.
          </p>
        </div>
        <div className="about-card">
          <h3 className="card-title">Quick Info</h3>
          <ul className="about-list">
            <li>📍 Based in Coimbatore, India</li>
            <li>💼 Open to Frontend / React roles</li>
            <li>⚙️ Prefers clean, minimal UIs</li>
            <li>🚀 Comfortable with REST APIs and Git</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
