import { useEffect, useState } from 'react';
import { HERO_PHRASES } from '../data/content';

export default function Hero({ onOpenBooking }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_PHRASES.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const current = HERO_PHRASES[activeIndex];

  return (
    <section id="top" className="hero">
      <div className="container hero-content">
        <span className="badge">
          <span className="badge-dot" />
          Digital Product Studio
        </span>

        <h1 className="hero-title">
          <span className="hero-tint">A great</span> business
          <br />
          <span className="hero-tint">is</span> the{' '}
          <span className="hero-device-pill" aria-hidden="true">
            <svg width="36" height="22" viewBox="0 0 36 22" fill="none">
              <rect x="2" y="4" width="14" height="14" rx="3" stroke="#93c5fd" strokeWidth="1.8" />
              <rect x="19" y="2" width="15" height="18" rx="3" stroke="#a855f7" strokeWidth="1.8" />
              <circle cx="26.5" cy="16" r="1.2" fill="#e2e8f0" />
            </svg>
          </span>{' '}
          result <span className="hero-tint">of a</span>
          <br />
          great{' '}
          <span
            key={current.text}
            className="rotating-word"
            style={{ color: current.color }}
          >
            {current.text}
          </span>
        </h1>

        <p className="hero-subtitle">
          We design, engineer, and scale high-performing web platforms, mobile apps,
          custom software, and AI-powered systems tailored to ambitious brands.
        </p>

        <div className="hero-actions">
          <button type="button" className="btn-primary" onClick={onOpenBooking}>
            Start Your Project
          </button>
          <a href="#works" className="btn-ghost">
            Explore Our Works
          </a>
        </div>

        <div className="hero-dots" role="tablist" aria-label="Featured capabilities">
          {HERO_PHRASES.map((phrase, index) => (
            <button
              key={phrase.text}
              type="button"
              role="tab"
              aria-selected={index === activeIndex}
              aria-label={`Show ${phrase.text}`}
              className={`hero-dot ${index === activeIndex ? 'active' : ''}`}
              style={index === activeIndex ? { background: phrase.color } : undefined}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}