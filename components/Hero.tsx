// components/Hero.tsx
export default function Hero() {
  return (
    <section id="hero" className="section hero">
      <div className="container hero-inner">
        <div>
          <p className="hero-tag">Software Engineer</p>
          <h1 className="hero-title">
            Hi, I&apos;m <span>Praveen</span>
          </h1>
          <p className="hero-subtitle">
            I build responsive, accessible, and performant user interfaces using
            HTML, CSS, JavaScript, and React.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="btn-primary">
              View Projects
            </a>
            <a href="/resume.pdf" className="btn-secondary" target="_blank">
              Download Resume
            </a>
          </div>
        </div>

        <div className="hero-card">
          <p><strong>Current Focus</strong></p>
          <p>React · Next.js · TypeScript · Modern UI</p>
          <p className="hero-status">• Open to Frontend Developer roles</p>
        </div>
      </div>
    </section>
  );
}
