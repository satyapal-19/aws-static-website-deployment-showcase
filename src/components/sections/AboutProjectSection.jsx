import AnimatedSection from "../shared/AnimatedSection";
import SectionHeading from "../shared/SectionHeading";
import { projectCards, targetUsers } from "../../utils/siteData";

export default function AboutProjectSection() {
  return (
    <AnimatedSection id="about" className="section shell" variant="fade-up">
      <SectionHeading
        eyebrow="About The Project"
        title="A modern static delivery pattern built for clarity, security, and scale"
        description="This website explains the architecture, rationale, and business value behind hosting a frontend project on Amazon S3 and accelerating it with CloudFront."
      />

      <div className="project-grid">
        {projectCards.map((card) => (
          <article key={card.title} className="glass-card project-card">
            <h3>{card.title}</h3>
            <p>{card.description}</p>
          </article>
        ))}
      </div>

      <div className="highlight-panel">
        <div>
          <span className="highlight-panel__eyebrow">Who this site helps</span>
          <h3>Designed for evaluators, learners, and teams validating deployment maturity</h3>
          <p>
            The content is intentionally structured so internship panels, students, developers, and startups can
            understand both the architecture and the reasoning behind each AWS service choice.
          </p>
        </div>
        <div className="target-chip-group">
          {targetUsers.map((user) => (
            <span key={user} className="target-chip">
              {user}
            </span>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
