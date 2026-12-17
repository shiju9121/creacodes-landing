import { WORKS } from '../data/content';

export default function Works() {
  return (
    <section id="works" className="section">
      <div className="container">
        <div className="section-header">
          <span className="badge">
            <span className="badge-dot" />
            Our Works
          </span>
          <h2 className="section-title">Selected client projects</h2>
          <p className="section-subtitle">
            A snapshot of web platforms, dashboards, and mobile apps shipped for growing teams.
          </p>
        </div>

        <div className="works-grid">
          {WORKS.map((work) => (
            <article key={work.title} className="work-card">
              <div className="img-frame work-media">
                <img src={work.image} alt={work.title} className="img-crop" />
              </div>
              <div className="work-category">{work.category}</div>
              <h3>{work.title}</h3>
              <p>{work.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}