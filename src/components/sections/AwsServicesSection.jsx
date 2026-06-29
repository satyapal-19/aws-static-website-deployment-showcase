import AnimatedSection from "../shared/AnimatedSection";
import Icon from "../shared/Icon";
import SectionHeading from "../shared/SectionHeading";
import { awsServices } from "../../utils/siteData";

export default function AwsServicesSection() {
  return (
    <AnimatedSection id="services" className="section shell" variant="fade-right">
      <SectionHeading
        eyebrow="AWS Services"
        title="Each service has a clear operational job in the deployment story"
        description="The stack keeps concerns clean: storage, edge delivery, protection, identity, DNS, certificates, and observability each contribute to a production-ready static website."
      />

      <div className="service-grid">
        {awsServices.map((service) => (
          <article key={service.title} className="service-card glass-card">
            <div className="service-card__icon-wrap">
              <Icon name={service.icon} className="service-card__icon" />
            </div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <ul className="service-card__benefits">
              {service.benefits.map((benefit) => (
                <li key={benefit}>{benefit}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </AnimatedSection>
  );
}
