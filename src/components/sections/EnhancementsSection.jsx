import AnimatedSection from "../shared/AnimatedSection";
import SectionHeading from "../shared/SectionHeading";
import { enhancements } from "../../utils/siteData";

export default function EnhancementsSection() {
  return (
    <AnimatedSection id="enhancements" className="section shell" variant="fade-left">
      <SectionHeading
        eyebrow="Future Enhancements"
        title="Clear next steps for turning the deployment into an even stronger platform"
        description="The current stack is intentionally lightweight, but it can grow into a broader production workflow with automation, protection layers, and infrastructure as code."
      />

      <div className="enhancement-grid">
        {enhancements.map((item) => (
          <article key={item} className="enhancement-card glass-card">
            <span className="enhancement-card__dot" />
            <h3>{item}</h3>
            <p>
              {item === "GitHub Actions" && "Automate build, test, and deployment steps directly from version control."}
              {item === "AWS Lambda" && "Introduce lightweight serverless logic for dynamic edge-aware workflows."}
              {item === "API Gateway" && "Extend the static site with secure API-backed interactions when needed."}
              {item === "AWS WAF" && "Add edge security rules to filter malicious or suspicious traffic patterns."}
              {item === "CloudTrail" && "Track account-level activity for stronger auditing and governance visibility."}
              {item === "Terraform" && "Codify the deployment architecture into reproducible infrastructure modules."}
              {item === "CloudFormation" && "Manage AWS resources declaratively inside a native AWS IaC workflow."}
              {item === "Multi-Region Delivery" && "Increase resilience with broader geographic origin strategies if requirements grow."}
              {item === "CI/CD Pipelines" && "Shorten release cycles by creating repeatable deployment automation from commit to production."}
            </p>
          </article>
        ))}
      </div>
    </AnimatedSection>
  );
}
