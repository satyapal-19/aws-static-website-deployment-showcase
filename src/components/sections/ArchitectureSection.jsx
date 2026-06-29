import architectureGrid from "../../assets/images/architecture-grid.svg";
import AnimatedSection from "../shared/AnimatedSection";
import Icon from "../shared/Icon";
import SectionHeading from "../shared/SectionHeading";
import { architectureFlow } from "../../utils/siteData";

export default function ArchitectureSection() {
  return (
    <AnimatedSection id="architecture" className="section shell architecture-section" variant="zoom">
      <SectionHeading
        eyebrow="Architecture Flow"
        title="From browser request to protected origin delivery"
        description="The request path is intentionally simple: users hit the CDN, the CDN pulls from a private S3 origin through OAC, and static files stay cleanly separated from runtime complexity."
      />

      <div className="architecture-panel glass-card">
        <div className="architecture-panel__diagram">
          {architectureFlow.map((node, index) => (
            <div key={node.title} className="architecture-step">
              <article className="architecture-step__card">
                <div className="architecture-step__icon">
                  <Icon name={node.icon} className="architecture-step__icon-svg" />
                </div>
                <h3>{node.title}</h3>
                <p>{node.description}</p>
              </article>
              {index < architectureFlow.length - 1 ? (
                <div className="architecture-step__connector" aria-hidden="true">
                  <span className="architecture-step__line" />
                  <span className="architecture-step__pulse" />
                </div>
              ) : null}
            </div>
          ))}
        </div>
        <img src={architectureGrid} alt="Abstract grid background for cloud architecture" className="architecture-panel__image" loading="lazy" />
      </div>
    </AnimatedSection>
  );
}
