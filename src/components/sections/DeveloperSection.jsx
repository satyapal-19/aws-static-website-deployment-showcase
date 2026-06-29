import developerOrbit from "../../assets/images/developer-orbit.svg";
import AnimatedSection from "../shared/AnimatedSection";
import SectionHeading from "../shared/SectionHeading";
import { developerProfile } from "../../utils/siteData";

export default function DeveloperSection() {
  return (
    <AnimatedSection id="developer" className="section shell developer-section" variant="fade-right">
      <SectionHeading
        eyebrow="About The Developer"
        title="A profile that connects cloud deployment thinking with frontend execution"
        description="This section highlights the background, project work, technical strengths, and achievements behind the AWS static website deployment showcase."
      />

      <div className="developer-layout">
        <article className="developer-profile glass-card">
          <img src={developerOrbit} alt="Abstract developer profile illustration" className="developer-profile__art" loading="lazy" />
          <div className="developer-profile__content">
            <span className="developer-profile__eyebrow">Satyapal Gaikwad</span>
            <h3>{developerProfile.education}</h3>
            <p>{developerProfile.cgpa}</p>
            <p>{developerProfile.experience}</p>
            <p>{developerProfile.summary}</p>

            <div className="developer-stats">
              {developerProfile.stats.map((stat) => (
                <div key={stat.label} className="developer-stats__item">
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </article>

        <div className="developer-content">
          <article className="glass-card">
            <h3>Cybersecurity Internship Highlights</h3>
            <ul className="tag-list">
              {developerProfile.securityHighlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>

          <article className="glass-card">
            <h3>Technical Skills</h3>
            <ul className="badge-list">
              {developerProfile.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </article>

          <article className="glass-card">
            <h3>Featured Projects</h3>
            <div className="developer-projects">
              {developerProfile.projects.map((project) => (
                <div key={project.title} className="developer-projects__item">
                  <h4>{project.title}</h4>
                  <span>{project.stack}</span>
                  <p>{project.description}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="glass-card">
            <h3>Achievements</h3>
            <ul className="achievement-list">
              {developerProfile.achievements.map((achievement) => (
                <li key={achievement}>{achievement}</li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </AnimatedSection>
  );
}
