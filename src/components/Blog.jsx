import { BLOG_POSTS } from '../data/content';

export default function Blog() {
  return (
    <section id="blog" className="section">
      <div className="container">
        <div className="section-header">
          <span className="badge">
            <span className="badge-dot" />
            Blog & Insights
          </span>
          <h2 className="section-title">Ideas from our team</h2>
          <p className="section-subtitle">
            Notes on product engineering, UX decisions, and practical automation.
          </p>
        </div>

        <div className="blog-grid">
          {BLOG_POSTS.map((post) => (
            <article key={post.title} className="blog-card">
              <div className="img-frame blog-media">
                <img src={post.image} alt={post.title} className="img-crop" />
              </div>
              <div className="blog-meta">
                <span>{post.tag}</span>
                <span>{post.date}</span>
              </div>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}