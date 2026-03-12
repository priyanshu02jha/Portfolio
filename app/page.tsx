import HeroSection from "@/components/hero-section"
import Navbar from "@/components/navbar"
import AboutSection from "@/components/about-section"
import SkillsSection from "@/components/skills-section"
import ProjectsSection from "@/components/projects-section"
import PublicationsSection from "@/components/publications-section"
import ExperienceSection from "@/components/experience-section"
import ContactSection from "@/components/contact-section"
import Footer from "@/components/footer"
import SectionDivider3D from "@/components/section-divider-3d"

export default function Home() {
  return (
    <main className="relative min-h-screen w-full bg-black perspective-container">
      <Navbar />
      <HeroSection />
      <SectionDivider3D variant="glow" color="rgba(99,102,241,0.4)" />
      <AboutSection />
      <SectionDivider3D variant="dots" color="rgba(168,85,247,0.5)" />
      <SkillsSection />
      <SectionDivider3D variant="plane" color="rgba(59,130,246,0.4)" />
      <ProjectsSection />
      <SectionDivider3D variant="glow" color="rgba(6,182,212,0.4)" />
      <PublicationsSection />
      <SectionDivider3D variant="dots" color="rgba(168,85,247,0.5)" />
      <ExperienceSection />
      <SectionDivider3D variant="plane" color="rgba(99,102,241,0.4)" />
      <ContactSection />
      <SectionDivider3D variant="glow" color="rgba(99,102,241,0.3)" />
      <Footer />
    </main>
  )
}
