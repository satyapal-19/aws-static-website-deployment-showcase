import AnimatedSection from "../shared/AnimatedSection";
import Counter from "../shared/Counter";
import SectionHeading from "../shared/SectionHeading";
import { performanceMetrics } from "../../utils/siteData";

export default function PerformanceSection() {
  return (
    <AnimatedSection id="performance" className="section shell" variant="zoom">
      <SectionHeading
        eyebrow="Performance"
        title="Operational outcomes that communicate speed and reliability at a glance"
        description="Static assets, CDN caching, and lightweight frontend delivery combine to create a fast, secure user experience without overengineering the stack."
      />

      <div className="metrics-grid">
        {performanceMetrics.map((metric) => (
          <Counter
            key={metric.label}
            value={metric.value}
            prefix={metric.prefix}
            suffix={metric.suffix}
            label={metric.label}
            description={metric.description}
          />
        ))}
      </div>
    </AnimatedSection>
  );
}
