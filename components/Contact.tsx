"use client";
export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container contact-grid">
        <div>
          <h2 className="section-title">Contact</h2>
          <p className="section-subtitle">
            Let&apos;s talk about frontend roles, freelance work, or collaboration.
          </p>
          <ul className="contact-info">
            <li>
              Email:{" "}
              <a href="mailto:praveenram1928@gmail.com" className="link">
                praveenram1928@gmail.com
              </a>
            </li>
            <li>
              GitHub:{" "}
              <a
                href="https://github.com/PraveenRamamoorthi"
                target="_blank"
                rel="noreferrer"
                className="link"
              >
                github.com/Praveen_Ramamoorthi
              </a>
            </li>
            <li>
              LinkedIn:{" "}
              <a
                href="https://www.linkedin.com/in/praveen-ramamoorthi-92b6ba224/"
                target="_blank"
                rel="noreferrer"
                className="link"
              >
                linkedin.com/in/Praveen-RamaMoorthi
              </a>
            </li>
          </ul>
        </div>

        <form
          className="contact-form"
          onSubmit={(e) => {
            e.preventDefault();
            alert("Thanks for reaching out! Please send me an email directly.");
          }}
        >
          <label className="field">
            <span>Name</span>
            <input type="text" placeholder="Your name" required />
          </label>
          <label className="field">
            <span>Email</span>
            <input type="email" placeholder="you@example.com" required />
          </label>
          <label className="field">
            <span>Message</span>
            <textarea rows={4} placeholder="Tell me about your project..." />
          </label>
          <button type="submit" className="btn-primary">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
