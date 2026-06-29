import AnimatedSection from "../shared/AnimatedSection";
import SectionHeading from "../shared/SectionHeading";
import { timelineSteps } from "../../utils/siteData";

export default function TimelineSection() {
  return (
    <AnimatedSection id="timeline" className="section shell" variant="fade-up">
      <SectionHeading
        eyebrow="Deployment Timeline"
        title="A clean seven-step path from origin storage to secure global delivery"
        description="The workflow is easy to explain and repeat, which makes it useful for demos, academic reviews, and production-minded frontend deployments."
      />

      <div className="timeline">
        {timelineSteps.map((step, index) => (
          <article key={step} className="timeline-card glass-card" style={{ "--delay": `${index * 90}ms` }}>
            <span className="timeline-card__index">Step {index + 1}</span>
            <h3>{step}</h3>
            <p>
              {index === 0 && "Create the origin storage layer and prepare bucket policies for secure frontend delivery."}
              {index === 1 && "Push the built static assets so the site has a clean source of truth for deployment."}
              {index === 2 && "Define how the bucket should behave for website assets and browser-friendly object access."}
              {index === 3 && "Attach origin protections so CloudFront becomes the only approved fetch path."}
              {index === 4 && "Distribute content globally with CDN caching, custom behaviors, and edge optimizations."}
              {index === 5 && "Attach certificates and secure transport so the public endpoint is trusted and encrypted."}
              {index === 6 && "Validate content, routing, performance, and caching behavior after the release goes live."}
            </p>
          </article>
        ))}
      </div>
    </AnimatedSection>
  );
}
