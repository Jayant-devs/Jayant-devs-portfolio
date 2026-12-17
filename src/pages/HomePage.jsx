import React from 'react';
import PageTransition from '../components/PageTransition';
import Hero from '../components/Hero';
import KineticScrollText from '../components/KineticScrollText';
import HomeAbout from '../components/HomeAbout';
import FeaturedProjects from '../components/FeaturedProjects';
import ContactCTA from '../components/ContactCTA';
import Footer from '../components/Footer';
import TerminalWidget from '../components/TerminalWidget';

export default function HomePage() {
  return (
    <PageTransition>
      <main style={{ position: 'relative', zIndex: 1 }}>
        <Hero />
        <KineticScrollText />
        <HomeAbout />
        <FeaturedProjects />
        <ContactCTA />
      </main>
      <Footer />
      <TerminalWidget />
    </PageTransition>
  );
}
