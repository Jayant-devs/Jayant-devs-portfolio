import React from 'react';
import ScrollProgress from './components/ScrollProgress';
import ReactiveBackground from './components/ReactiveBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Timeline from './components/Timeline';
import LeetCodeStats from './components/LeetCodeStats';
import Capabilities from './components/Capabilities';
import Contact from './components/Contact';
import TerminalWidget from './components/TerminalWidget';

export default function App() {
  return (
    <div style={{ position: 'relative', overflowX: 'hidden' }}>
      {/* Scroll Depth Progress Bar */}
      <ScrollProgress />

      {/* Velocity-Responsive Background & Flying Rocket Canvas */}
      <ReactiveBackground />

      {/* Navigation Header */}
      <Navbar />

      {/* Main Content Sections */}
      <main style={{ position: 'relative', zIndex: 1 }}>
        <Hero />
        <About />
        <Projects />
        <Timeline />
        <LeetCodeStats username="erK8DJ0FyA" />
        <Capabilities />
        <Contact />
      </main>

      {/* Floating Interactive CLI Terminal */}
      <TerminalWidget />
    </div>
  );
}
