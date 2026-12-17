import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

import ScrollProgress from './components/ScrollProgress';
import ReactiveBackground from './components/ReactiveBackground';
import Navbar from './components/Navbar';
import CustomCursor from './components/CustomCursor';
import { AudioProvider } from './components/AudioEffects';
import EasterEggs from './components/EasterEggs';
import ScrollToTop from './components/ScrollToTop';

import HomePage from './pages/HomePage';
import ProjectsPage from './pages/ProjectsPage';
import AboutPage from './pages/AboutPage';

/**
 * AnimatedRoutes — lives inside BrowserRouter so it can call useLocation().
 * AnimatePresence with mode="wait" ensures the exit animation completes
 * before the next page mounts.
 */
function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/about" element={<AboutPage />} />
        {/* Catch-all — redirect unknown routes to Home */}
        <Route path="*" element={<HomePage />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <AudioProvider>
      <BrowserRouter>
        <div style={{ position: 'relative', overflowX: 'hidden' }}>
          {/* Global: always visible on every page */}
          <ScrollProgress />
          <ReactiveBackground />
          <Navbar />
          <ScrollToTop />

          {/* Page content with fade transitions */}
          <AnimatedRoutes />

          {/* Global overlays */}
          <CustomCursor />
          <EasterEggs />
        </div>
      </BrowserRouter>
    </AudioProvider>
  );
}
