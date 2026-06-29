import AnimatedSection from "../shared/AnimatedSection";
import SectionHeading from "../shared/SectionHeading";
import { testingRows } from "../../utils/siteData";

export default function TestingSection() {
  return (
    <AnimatedSection id="testing" className="section shell" variant="fade-up">
      <SectionHeading
        eyebrow="Testing Matrix"
        title="A concise validation view for deployment readiness"
        description="This checklist mirrors the kinds of items evaluators and engineers care about when reviewing a static website deployment."
      />

      <div className="glass-card table-card">
        <div className="testing-table" role="table" aria-label="Testing results">
          <div className="testing-table__head" role="rowgroup">
            <div role="row">
              <span role="columnheader">Check</span>
              <span role="columnheader">Result</span>
              <span role="columnheader">Notes</span>
            </div>
          </div>
          <div className="testing-table__body" role="rowgroup">
            {testingRows.map((row) => (
              <div key={row.test} className="testing-table__row" role="row">
                <span role="cell">{row.test}</span>
                <span role="cell">
                  <span className={`status-pill status-pill--${row.status.toLowerCase()}`}>{row.status}</span>
                </span>
                <span role="cell">{row.notes}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
