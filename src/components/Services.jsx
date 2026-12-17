import { SERVICES } from '../data/content';

export default function Services({ onOpenBooking }) {
  return (
    <section id="services" className="section">
      <div className="container">
        <div className="section-header">
          <span className="badge">
            <span className="badge-dot" />
            Our Services
          </span>
          <h2 className="section-title">End-to-end digital engineering</h2>
          <p className="section-subtitle">
            Every engagement covers discovery, UI/UX design, development, QA, and launch support.
          </p>
        </div>

        <div className="services-list">
          {SERVICES.map((service) => (
            <article key={service.number} className="service-card">
              <div className="service-num">{service.number}</div>
              <div className="service-body">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <div className="tag-row">
                  {service.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                  <button type="button" className="tag" style={{ cursor: 'pointer' }} onClick={onOpenBooking}>
                    Discuss →
                  </button>
                </div>
              </div>
              <div className="img-frame service-media">
                <img src={service.image} alt={service.title} className="img-crop" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}