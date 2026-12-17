import React from 'react';
import PageTransition from '../components/PageTransition';
import PageHero from '../components/PageHero';
import Projects from '../components/Projects';
import AdditionalProjects from '../components/AdditionalProjects';
import EngineeringMindset from '../components/EngineeringMindset';
import ContactCTA from '../components/ContactCTA';
import Footer from '../components/Footer';
import TerminalWidget from '../components/TerminalWidget';

export default function ProjectsPage() {
  return (
    <PageTransition>
      <main style={{ position: 'relative', zIndex: 1 }}>
        <PageHero
          kicker="Engineering Work"
          title={<>Embedded firmware, sensor fusion, and hardware–software systems.</>}
          subtitle="6 documented flagship case studies (with hardware photos, schematics & demo video), 4 additional engineering builds, and active R&D concepts. Click any card to inspect the full engineering breakdown."
        />
        <Projects />
        <AdditionalProjects />
        <EngineeringMindset />
        <ContactCTA />
      </main>
      <Footer />
      <TerminalWidget />
    </PageTransition>
  );
}
