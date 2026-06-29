import { useState } from "react";
import heroClouds from "../../assets/images/hero-clouds.svg";
import useTypewriter from "../../hooks/useTypewriter";

export default function HeroSection({ onNavigate }) {
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const typedText = useTypewriter(["S3 durability", "CloudFront acceleration", "OAC hardening"]);

  const handlePointerMove = (event) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 24;
    const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 24;
    setPointer({ x, y });
  };

  return (
    <section
      id="hero"
      className="hero"
      onMouseMove={handlePointerMove}
      onMouseLeave={() => setPointer({ x: 0, y: 0 })}
    >
      <div className="hero__backdrop" />
      <div className="hero__particles" aria-hidden="true" />
      <div className="shell hero__grid">
        <div className="hero__content">
          <span className="hero__eyebrow">Cloud Architecture • Static Delivery • Frontend Portfolio</span>
          <h1>Deploy Static Websites on AWS with Speed, Security & Reliability</h1>
          <p className="hero__subtitle">
            Learn how Amazon S3 and CloudFront deliver secure, scalable, low-cost static websites using modern cloud
            architecture.
          </p>
          <div className="hero__typed-line">
            <span className="hero__typed-label">Optimized for</span>
            <span className="hero__typed-text">{typedText}</span>
            <span className="hero__typed-caret" />
          </div>
          <div className="hero__actions">
            <button type="button" className="button" onClick={() => onNavigate("about")}>
              Explore Project
            </button>
            <button type="button" className="button button--ghost" onClick={() => onNavigate("architecture")}>
              View Architecture
            </button>
          </div>
          <div className="hero__chips">
            <span>Private S3 origin</span>
            <span>HTTPS at the edge</span>
            <span>Global CDN caching</span>
          </div>
        </div>

        <div className="hero__visual" style={{ transform: `translate3d(${pointer.x}px, ${pointer.y}px, 0)` }}>
          <img src={heroClouds} alt="Abstract cloud deployment illustration" className="hero__image" />
          <div className="hero__status-card glass-card">
            <div className="hero__status-pill">Deployment Flow</div>
            <ul>
              <li>S3 stores static assets</li>
              <li>CloudFront caches globally</li>
              <li>OAC protects the origin path</li>
              <li>HTTPS stays enforced at scale</li>
            </ul>
          </div>
        </div>
      </div>

      <button type="button" className="hero__scroll-indicator" onClick={() => onNavigate("about")} aria-label="Scroll to project overview">
        <span />
      </button>
      <div className="section-wave section-wave--hero" aria-hidden="true" />
    </section>
  );
}
