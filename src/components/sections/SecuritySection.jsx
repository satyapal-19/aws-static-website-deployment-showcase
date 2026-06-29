import AnimatedSection from "../shared/AnimatedSection";
import Icon from "../shared/Icon";
import SectionHeading from "../shared/SectionHeading";
import { securityPoints } from "../../utils/siteData";

export default function SecuritySection() {
  return (
    <AnimatedSection id="security" className="section shell security-section" variant="fade-right">
      <SectionHeading
        eyebrow="Security Model"
        title="Security is designed into the delivery path, not bolted on after deployment"
        description="The architecture uses private origins, IAM boundaries, TLS, and policy-based access control so the frontend remains publicly reachable without exposing the storage layer."
      />

      <div className="security-layout">
        <div className="security-summary glass-card">
          <span className="security-summary__eyebrow">Protection Layers</span>
          <h3>Private bucket, controlled origin access, encrypted transport, and operational guardrails</h3>
          <p>
            This design reduces bypass paths, centralizes delivery through CloudFront, and reinforces least-privilege
            thinking throughout the deployment lifecycle.
          </p>
        </div>
        <div className="security-grid">
          {securityPoints.map((point) => (
            <article key={point.title} className="security-card glass-card">
              <Icon name={point.icon} className="security-card__icon" />
              <h3>{point.title}</h3>
              <p>{point.description}</p>
            </article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
