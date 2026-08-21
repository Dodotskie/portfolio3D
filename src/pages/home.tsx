import { Layout } from "@/components/common/layout";
import { AboutSection, ContactSection, HeroSection, ProjectsSection, SkillsSection } from "@/components/features";

export default function HomePage() {
  return (
    <Layout>
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ContactSection />
    </Layout>
  );
}
