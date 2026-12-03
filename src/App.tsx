/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import {
  COMPANY_TOOLS,
  MARQUEE_ITEMS_PRIMARY,
  MARQUEE_ITEMS_SECONDARY,
  PROJECTS,
  type ProjectItem,
} from './data/portfolioData';
import { ThemeProvider } from './context/ThemeContext';
import { AboutExperienceSection } from './components/AboutExperienceSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import {
  CustomPointerRing,
  KineticMarquee,
  ScrollProgressBar,
} from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { ProjectLightboxModal } from './components/ProjectLightboxModal';
import { ProjectsShowcaseSection } from './components/ProjectsShowcaseSection';
import { SkillsMatrixSection } from './components/SkillsMatrixSection';

const ALL_BUILDS: ProjectItem[] = [...COMPANY_TOOLS, ...PROJECTS];

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)] transition-colors duration-300">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-[#E10600] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>

        <ScrollProgressBar />
        <CustomPointerRing />
        <Navbar />

        <main id="main-content">
          <HeroSection />
          <KineticMarquee
            primaryItems={MARQUEE_ITEMS_PRIMARY}
            secondaryItems={MARQUEE_ITEMS_SECONDARY}
          />
          <AboutExperienceSection />
          <SkillsMatrixSection onSelectProject={setSelectedProject} />
          <ProjectsShowcaseSection onSelectProject={setSelectedProject} />
          <ContactSection />
        </main>

        <Footer />

        <ProjectLightboxModal
          project={selectedProject}
          projects={ALL_BUILDS}
          onSelectProject={setSelectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </ThemeProvider>
  );
}
