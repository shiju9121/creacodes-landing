import { ABOUT_IMAGE, STATS } from '../data/content';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container about-grid">
        <div className="img-frame about-media">
          <img src={ABOUT_IMAGE} alt="Creacodes strategy and design workspace" className="img-crop" />
        </div>

        <div>
          <span className="badge">
            <span className="badge-dot" />
            About Us
          </span>
          <h2 className="section-title">Building digital foundations that scale with your business</h2>
          <p className="about-copy">
            From early-stage MVPs to enterprise workflows, our engineers and designers pair
            sharp interface craft with reliable architecture—keeping delivery transparent
            and focused on measurable outcomes.
          </p>

          <div className="stats-grid">
            {STATS.map((stat) => (
              <div key={stat.label} className="stat-card">
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}