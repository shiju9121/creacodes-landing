import { TESTIMONIALS } from '../data/content';

export default function Testimonials() {
  return (
    <section id="testimonials" className="section">
      <div className="container">
        <div className="section-header center">
          <span className="badge">
            <span className="badge-dot" />
            Testimonials
          </span>
          <h2 className="section-title">Trusted by founders and product teams</h2>
        </div>

        <div className="testimonials-grid">
          {TESTIMONIALS.map((item) => (
            <figure key={item.name} className="testimonial-card">
              <blockquote className="testimonial-quote">“{item.quote}”</blockquote>
              <figcaption className="testimonial-author">
                <div className="avatar-wrap">
                  <img src={item.avatar} alt={item.name} className="avatar-img" />
                </div>
                <div>
                  <div className="author-name">{item.name}</div>
                  <div className="author-role">{item.role}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}