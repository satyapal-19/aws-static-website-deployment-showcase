import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Footer from "../components/layout/Footer";
import AboutProjectSection from "../components/sections/AboutProjectSection";
import ArchitectureSection from "../components/sections/ArchitectureSection";
import AwsServicesSection from "../components/sections/AwsServicesSection";
import ContactSection from "../components/sections/ContactSection";
import DeveloperSection from "../components/sections/DeveloperSection";
import EnhancementsSection from "../components/sections/EnhancementsSection";
import FaqSection from "../components/sections/FaqSection";
import FeaturesSection from "../components/sections/FeaturesSection";
import HeroSection from "../components/sections/HeroSection";
import PerformanceSection from "../components/sections/PerformanceSection";
import SecuritySection from "../components/sections/SecuritySection";
import TestingSection from "../components/sections/TestingSection";
import TimelineSection from "../components/sections/TimelineSection";

export default function HomePage() {
  const location = useLocation();
  const navigate = useNavigate();

  const scrollToSection = (sectionId) => {
    const target = document.getElementById(sectionId);
    if (!target) {
      return;
    }

    target.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState({}, "", `#${sectionId}`);
  };

  useEffect(() => {
    const targetId = location.state?.scrollTo || window.location.hash.replace("#", "");

    if (!targetId) {
      return;
    }

    const timeout = window.setTimeout(() => {
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }

      if (location.state?.scrollTo) {
        navigate("/", { replace: true, state: null });
      }
    }, 120);

    return () => window.clearTimeout(timeout);
  }, [location.state, navigate]);

  return (
    <main className="page-shell">
      <HeroSection onNavigate={scrollToSection} />
      <AboutProjectSection />
      <AwsServicesSection />
      <ArchitectureSection />
      <FeaturesSection />
      <TimelineSection />
      <SecuritySection />
      <PerformanceSection />
      <TestingSection />
      <EnhancementsSection />
      <DeveloperSection />
      <FaqSection />
      <ContactSection />
      <Footer onNavigate={scrollToSection} />
    </main>
  );
}
