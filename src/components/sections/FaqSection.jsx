import { useState } from "react";
import AnimatedSection from "../shared/AnimatedSection";
import SectionHeading from "../shared/SectionHeading";
import Icon from "../shared/Icon";
import { faqItems } from "../../utils/siteData";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <AnimatedSection id="faq" className="section shell" variant="fade-up">
      <SectionHeading
        eyebrow="FAQ"
        title="Answers to the cloud deployment questions reviewers ask most often"
        description="The accordion covers architecture intent, security choices, performance expectations, and ways this deployment can expand over time."
        align="center"
      />

      <div className="faq-list">
        {faqItems.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <article key={item.question} className={`faq-item glass-card ${isOpen ? "is-open" : ""}`}>
              <button type="button" className="faq-item__trigger" onClick={() => setOpenIndex(isOpen ? -1 : index)}>
                <span>{item.question}</span>
                <span className="faq-item__icon">
                  <Icon name={isOpen ? "close" : "menu"} className="faq-item__icon-svg" />
                </span>
              </button>
              <div className="faq-item__content">
                <p>{item.answer}</p>
              </div>
            </article>
          );
        })}
      </div>
    </AnimatedSection>
  );
}
