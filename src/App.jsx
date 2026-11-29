import { useEffect, useState } from "react";
import SmoothScroll from "./components/SmoothScroll";
import ScrollSequence from "./components/ScrollSequence";
import HeroContent from "./components/HeroContent";
import AboutContent from "./components/AboutContent";
import Navbar from "./components/Navbar";
import StatsSection from "./components/StatsSection";
import ExperienceSection from "./components/ExperienceSection";
import SkillsSection from "./components/SkillsSection";
import ProjectsSection from "./components/ProjectsSection";
import ProjectCaseStudy from "./components/ProjectCaseStudy";
import ServicesSection from "./components/ServicesSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import { projects } from "./data/projectsData";

function getProjectFromHash() {
  const match = window.location.hash.match(/^#\/projects\/([^/]+)$/);
  if (!match) return null;
  return projects.find((p) => p.id === match[1]) || null;
}

export default function App() {
  const [activeProject, setActiveProject] = useState(getProjectFromHash);

  useEffect(() => {
    const onHashChange = () => {
      const next = getProjectFromHash();
      setActiveProject(next);
      if (next) {
        window.scrollTo({ top: 0, behavior: "instant" });
      } else if (window.location.hash && !window.location.hash.startsWith("#/")) {
        const targetHash = window.location.hash;
        requestAnimationFrame(() => {
          document.querySelector(targetHash)?.scrollIntoView({ behavior: "smooth" });
        });
      }
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const handleBackToPortfolio = () => {
    window.location.hash = "#projects";
  };

  if (activeProject) {
    return (
      <div className="relative bg-black text-white selection:bg-cyan-400 selection:text-black">
        <Navbar />
        <ProjectCaseStudy project={activeProject} onBack={handleBackToPortfolio} />
        <Footer />
      </div>
    );
  }

  return (
    <SmoothScroll>
      <div className="relative bg-black text-white selection:bg-cyan-400 selection:text-black">
        {/* Navigation Bar */}
        <Navbar />

        {/* 1. Hero Canvas Sequence */}
        <div id="hero" className="relative">
          <ScrollSequence name="hero" frameCount={144} scrollLength={2200}>
            {(progress, reducedMotion) => (
              <HeroContent progress={progress} reducedMotion={reducedMotion} />
            )}
          </ScrollSequence>
        </div>

        {/* 2. Key Metrics & Impact */}
        <StatsSection />

        {/* 3. Work Experience & Leadership */}
        <ExperienceSection />

        {/* 4. About Canvas Sequence (Moved after Work Experience) */}
        <div id="about" className="relative">
          <ScrollSequence name="about" frameCount={96} scrollLength={3500}>
            {(progress, reducedMotion) => (
              <AboutContent progress={progress} reducedMotion={reducedMotion} />
            )}
          </ScrollSequence>
        </div>

        {/* 5. Technical Stack & Skills */}
        <SkillsSection />

        {/* 6. Featured Projects */}
        <ProjectsSection />

        {/* 7. Solutions & Services */}
        <ServicesSection />

        {/* 8. Contact & Inquiry */}
        <ContactSection />

        {/* 9. Footer */}
        <Footer />
      </div>
    </SmoothScroll>
  );
}