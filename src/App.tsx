import AboutSection from "./components/AboutSection";
import Background from "./components/Background";
import BackToTop from "./components/BackToTop";
import CertificationsSection from "./components/CertificationsSection";
import ContactSection from "./components/ContactSection";
import EducationSection from "./components/EducationSection";
import ExperienceSection from "./components/ExperienceSection";
import Footer from "./components/Footer";
import HeroSection from "./components/HeroSection";
import LeadershipSection from "./components/LeadershipSection";
import Navbar from "./components/Navbar";
import ScrollProgress from "./components/ScrollProgress";
import ProjectsSection from "./components/ProjectsSection";
import SkillsSection from "./components/SkillsSection";
import { PROFILE } from "./data/portfolio";
import { useResumeAvailable } from "./hooks/useResumeAvailable";
import { useTheme } from "./hooks/useTheme";

export default function App() {
  const { theme, toggle } = useTheme();
  const resumeAvailable = useResumeAvailable(PROFILE.resume);

  return (
    <>
      <a href="#about" className="sr-only z-[60] rounded-md bg-bg px-4 py-2 focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to content</a>
      <ScrollProgress />
      <Background />
      <Navbar theme={theme} onToggleTheme={toggle} resumeAvailable={resumeAvailable} />
      <main>
        <HeroSection resumeAvailable={resumeAvailable} />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <EducationSection />
        <LeadershipSection />
        <CertificationsSection />
        <ContactSection />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
