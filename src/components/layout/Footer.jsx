import Icon from "../shared/Icon";

export default function Footer({ onNavigate }) {
  return (
    <footer className="site-footer">
      <div className="shell site-footer__grid">
        <div className="site-footer__intro">
          <div className="brand-badge">
            <span className="brand-badge__cube" />
            <span className="brand-badge__text">AWS Static Deployment</span>
          </div>
          <p>
            A portfolio-grade cloud deployment showcase focused on secure static delivery, polished frontend execution,
            and clear architectural storytelling.
          </p>
          <div className="site-footer__socials">
            <button type="button" className="social-button" onClick={() => onNavigate("developer")} aria-label="Developer profile">
              <Icon name="github" className="social-button__icon" />
            </button>
            <button type="button" className="social-button" onClick={() => onNavigate("developer")} aria-label="Professional summary">
              <Icon name="linkedin" className="social-button__icon" />
            </button>
            <button type="button" className="social-button" onClick={() => onNavigate("contact")} aria-label="Contact form">
              <Icon name="mail" className="social-button__icon" />
            </button>
          </div>
        </div>

        <div className="site-footer__links">
          <h3>Quick Links</h3>
          <button type="button" onClick={() => onNavigate("about")}>
            Project Overview
          </button>
          <button type="button" onClick={() => onNavigate("features")}>
            Features
          </button>
          <button type="button" onClick={() => onNavigate("faq")}>
            FAQ
          </button>
          <button type="button" onClick={() => onNavigate("contact")}>
            Contact
          </button>
        </div>

        <div className="site-footer__links">
          <h3>AWS Services</h3>
          <button type="button" onClick={() => onNavigate("services")}>
            Amazon S3
          </button>
          <button type="button" onClick={() => onNavigate("services")}>
            CloudFront
          </button>
          <button type="button" onClick={() => onNavigate("security")}>
            IAM & OAC
          </button>
          <button type="button" onClick={() => onNavigate("performance")}>
            Monitoring
          </button>
        </div>

        <div className="site-footer__links">
          <h3>Connect</h3>
          <button type="button" onClick={() => onNavigate("developer")}>
            GitHub Projects
          </button>
          <button type="button" onClick={() => onNavigate("developer")}>
            LinkedIn-ready Profile
          </button>
          <button type="button" onClick={() => onNavigate("contact")}>
            Email Inquiry
          </button>
          <button type="button" onClick={() => onNavigate("hero")}>
            Back To Top
          </button>
        </div>
      </div>
      <div className="shell site-footer__bar">
        <span>Built with React, Vite, pure CSS, and AWS deployment storytelling.</span>
        <span>© 2026 Satyapal Gaikwad</span>
      </div>
    </footer>
  );
}
