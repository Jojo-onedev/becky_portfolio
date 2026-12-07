/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { PORTFOLIO_PROJECTS, PortfolioProject } from './data/portfolioData';
import { MarqueeRibbon, ScrollProgressBar } from './components/MotionPrimitives';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { DesignPillarsSection } from './components/DesignPillarsSection';
import { ProcessAboutSection } from './components/ProcessAboutSection';
import { PortfolioSection } from './components/PortfolioSection';
import { LogoFolioSection } from './components/LogoFolioSection';
import { ServicesSection } from './components/ServicesSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ContactSection } from './components/ContactSection';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ProjectInquiryModal } from './components/ProjectInquiryModal';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquirySubject, setInquirySubject] = useState<string>('');

  const handleOpenInquiry = (subject = '') => {
    setInquirySubject(subject);
    setInquiryOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-zinc-900">
        <ScrollProgressBar />
        <Header onOpenInquiry={() => handleOpenInquiry()} />

        <main>
          <HeroSection onOpenInquiry={() => handleOpenInquiry()} />

          <DesignPillarsSection />

          <MarqueeRibbon
            items={[
              'Brand Identity Design',
              'Bespoke Logo Marks',
              'Social Media Campaigns',
              'Print & Large Format',
              'Editorial & Publication',
              'Becky Digital Creations',
            ]}
          />

          <ProcessAboutSection onOpenInquiry={() => handleOpenInquiry()} />

          <PortfolioSection onSelectProject={setSelectedProject} />

          <LogoFolioSection onSelectProject={setSelectedProject} />

          <ServicesSection onSelectService={(serviceTitle) => handleOpenInquiry(serviceTitle)} />

          <ReviewsSection />

          <ContactSection onOpenInquiry={() => handleOpenInquiry()} />
        </main>

        <CaseStudyModal
          project={selectedProject}
          allProjects={PORTFOLIO_PROJECTS}
          onClose={() => setSelectedProject(null)}
          onSelectProject={setSelectedProject}
          onRequestSimilar={(projectTitle) => handleOpenInquiry(projectTitle)}
        />

        <ProjectInquiryModal
          isOpen={inquiryOpen}
          initialSubject={inquirySubject}
          onClose={() => setInquiryOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
