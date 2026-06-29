import AnimatedSection from "../shared/AnimatedSection";
import Icon from "../shared/Icon";
import SectionHeading from "../shared/SectionHeading";
import { features } from "../../utils/siteData";

export default function FeaturesSection() {
  return (
    <AnimatedSection id="features" className="section shell" variant="fade-left">
      <SectionHeading
        eyebrow="Core Features"
        title="The deployment model is fast, resilient, and practical for real-world static experiences"
        description="These capabilities make the architecture a strong choice for frontend portfolios, product sites, internal documentation, and marketing experiences."
      />

      <div className="feature-grid">
        {features.map((feature) => (
          <article key={feature.title} className="feature-card glass-card">
            <Icon name={feature.icon} className="feature-card__icon" />
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </article>
        ))}
      </div>
    </AnimatedSection>
  );
}
