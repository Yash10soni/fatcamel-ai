import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AskAIPillBar from './components/AskAIPillBar';
import TrustBar from './components/TrustBar';
import ServicesGrid from './components/ServicesGrid';
import InteractiveWorkforceBuilder from './components/InteractiveWorkforceBuilder';
import IndustryVerticals from './components/IndustryVerticals';
import Testimonials from './components/Testimonials';
import CaseStudyHighlight from './components/CaseStudyHighlight';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import AuditModal from './components/AuditModal';

export default function Homepage() {
  const [auditModalOpen, setAuditModalOpen] = useState(false);

  const handleOpenAuditModal = () => {
    setAuditModalOpen(true);
  };

  const handleScrollToCaseStudies = () => {
    const el = document.getElementById('case-studies');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white selection:bg-blue-500 selection:text-white font-sans antialiased overflow-x-hidden">
      {/* 1. Navbar */}
      <Navbar onOpenAuditModal={handleOpenAuditModal} />

      {/* Main Page Sections */}
      <main className="relative z-10">
        {/* 2. Hero Section with Cyberpunk AI City Background & Micro-Terminal */}
        <Hero
          onOpenAuditModal={handleOpenAuditModal}
          onScrollToCaseStudies={handleScrollToCaseStudies}
        />

        {/* Floating Ask AI Pill Bar Widget */}
      

        {/* 3. Key Metrics Trust Bar */}
        <TrustBar />

        {/* 4. Automation Services & Architecture Stack */}
        <ServicesGrid onOpenAuditModal={handleOpenAuditModal} />

        {/* 5. Interactive AI Workforce Simulator & ROI Calculator Lab */}
        <InteractiveWorkforceBuilder onOpenAuditModal={handleOpenAuditModal} />

        {/* 6. Sector & Industry Verticals */}
        <IndustryVerticals onOpenAuditModal={handleOpenAuditModal} />

        {/* 7. Verified Client Testimonials */}
        <Testimonials />

        {/* 8. Featured Enterprise Case Study Highlight */}
        <CaseStudyHighlight onOpenAuditModal={handleOpenAuditModal} />

        {/* 9. FAQ Section */}
        <FAQ />

        {/* 10. Final Lead Audit Form & CTA */}
        <FinalCTA />
      </main>

  <AskAIPillBar />
      {/* 11. Footer */}
      <Footer onOpenAuditModal={handleOpenAuditModal} />

      {/* Audit Modal Drawer */}
      <AuditModal
        isOpen={auditModalOpen}
        onClose={() => setAuditModalOpen(false)}
      />
    </div>
  );
}
