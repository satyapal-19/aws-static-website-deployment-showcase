import { useEffect, useRef, useState } from "react";
import AnimatedSection from "../shared/AnimatedSection";
import SectionHeading from "../shared/SectionHeading";

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: ""
};

export default function ContactSection() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const validateForm = () => {
    const nextErrors = {};

    if (!formData.name.trim()) {
      nextErrors.name = "Please enter your name.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (!formData.subject.trim()) {
      nextErrors.subject = "Please add a subject.";
    }

    if (formData.message.trim().length < 20) {
      nextErrors.message = "Please provide at least 20 characters in your message.";
    }

    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validateForm();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setSuccess(true);
    setFormData(initialForm);

    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
    }

    timerRef.current = window.setTimeout(() => setSuccess(false), 2600);
  };

  return (
    <AnimatedSection id="contact" className="section shell contact-section" variant="fade-left">
      <SectionHeading
        eyebrow="Contact"
        title="Open a conversation about cloud deployment, frontend work, or internship evaluation"
        description="The form is styled like a professional project handoff touchpoint and includes inline validation with a polished success state."
      />

      <div className="contact-layout">
        <article className="contact-copy glass-card">
          <span className="contact-copy__eyebrow">Why reach out</span>
          <h3>Discuss deployment decisions, frontend execution, or portfolio presentation strategy</h3>
          <p>
            This demo contact workflow is tailored for project reviews, technical discussions, and opportunities related
            to cloud, frontend engineering, and cybersecurity-adjacent problem solving.
          </p>
          <div className="contact-copy__points">
            <span>Architecture walkthroughs</span>
            <span>Frontend portfolio reviews</span>
            <span>Internship and project discussions</span>
          </div>
        </article>

        <form className="contact-form glass-card" onSubmit={handleSubmit} noValidate>
          <label>
            Name
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={(event) => setFormData((current) => ({ ...current, name: event.target.value }))}
              placeholder="Your full name"
            />
            {errors.name ? <span className="field-error">{errors.name}</span> : null}
          </label>

          <label>
            Email
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={(event) => setFormData((current) => ({ ...current, email: event.target.value }))}
              placeholder="you@example.com"
            />
            {errors.email ? <span className="field-error">{errors.email}</span> : null}
          </label>

          <label>
            Subject
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={(event) => setFormData((current) => ({ ...current, subject: event.target.value }))}
              placeholder="How can we collaborate?"
            />
            {errors.subject ? <span className="field-error">{errors.subject}</span> : null}
          </label>

          <label>
            Message
            <textarea
              name="message"
              rows="6"
              value={formData.message}
              onChange={(event) => setFormData((current) => ({ ...current, message: event.target.value }))}
              placeholder="Share your question, review request, or deployment discussion topic..."
            />
            {errors.message ? <span className="field-error">{errors.message}</span> : null}
          </label>

          <button type="submit" className="button">
            Send Message
          </button>

          <div className={`success-popup ${success ? "is-visible" : ""}`} role="status" aria-live="polite">
            Message captured successfully for this demo flow.
          </div>
        </form>
      </div>
    </AnimatedSection>
  );
}
