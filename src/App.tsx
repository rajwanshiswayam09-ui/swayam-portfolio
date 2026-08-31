import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { SkillsSection } from './components/SkillsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { DesignSystemInspector } from './components/DesignSystemInspector';

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isDesignInspectorOpen, setIsDesignInspectorOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0f0715] text-white selection:bg-[#8750F7]/40 selection:text-white font-sans antialiased">
      {/* Fixed Navigation Header */}
      <Navbar
        onOpenResume={() => setIsResumeOpen(true)}
        onOpenDesignSystem={() => setIsDesignInspectorOpen(true)}
      />

      {/* Main Single-Page Portfolio Flow matching the reference design layout */}
      <main id="main-content">
        {/* 1. Hero Section */}
        <Hero onOpenResume={() => setIsResumeOpen(true)} />

        {/* 2. My Recent Works */}
        <ProjectsSection />

        {/* 3. My Experience & My Education */}
        <ExperienceSection />

        {/* 4. My Skills */}
        <SkillsSection />

        {/* 5. Client Testimonials */}
        <TestimonialsSection />

        {/* 6. Contact / Let's Work Together */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* CV / Resume Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

      {/* Design System Token Inspector Modal */}
      <DesignSystemInspector
        isOpen={isDesignInspectorOpen}
        onClose={() => setIsDesignInspectorOpen(false)}
      />
    </div>
  );
}
