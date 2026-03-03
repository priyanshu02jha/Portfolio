import HeroSection from "@/components/hero-section"
import Navbar from "@/components/navbar"
import AboutSection from "@/components/about-section"
import SkillsSection from "@/components/skills-section"
import ProjectsSection from "@/components/projects-section"
import PublicationsSection from "@/components/publications-section"
import ExperienceSection from "@/components/experience-section"
import ContactSection from "@/components/contact-section"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="relative min-h-screen w-full bg-black">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <PublicationsSection />
      <ExperienceSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
