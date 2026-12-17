import React from 'react';
import PageTransition from '../components/PageTransition';
import PageHero from '../components/PageHero';
import About from '../components/About';
import Timeline from '../components/Timeline';
import Capabilities from '../components/Capabilities';
import LabBench from '../components/LabBench';
import GitHubSection from '../components/GitHubSection';
import EngineeringMetrics from '../components/EngineeringMetrics';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

export default function AboutPage() {
  return (
    <PageTransition>
      <main style={{ position: 'relative', zIndex: 1 }}>
        <PageHero
          kicker="About Jayant"
          title={<>Embedded Systems & Electronics Engineer.</>}
          subtitle="Pre-final-year B.Tech. ECE undergraduate at LNMIIT Jaipur (CGPA 8.06/10) · Research Intern at IIT Ropar (Summer 2026) · Open to research and industry internships for Summer 2027."
          accentColor="var(--accent-cyan)"
          showPortrait
        />
        <About />
        <Timeline />
        <Capabilities />
        <LabBench />
        <GitHubSection />
        <EngineeringMetrics />
        <Contact />
      </main>
      <Footer />
    </PageTransition>
  );
}
