import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Github, Linkedin, Menu, X, ArrowUpRight, Cpu, FileText } from 'lucide-react';
import Magnetic from './Magnetic';

const navLinks = [
  { name: 'Home', to: '/' },
  { name: 'Projects', to: '/projects' },
  { name: 'About', to: '/about' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Close drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 25);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: scrolled ? '0.75rem 0' : '1.25rem 0',
        transition: 'all 0.25s ease-in-out',
        background: scrolled ? 'rgba(6, 9, 14, 0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(16, 185, 129, 0.15)' : '1px solid transparent',
      }}
    >
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

        {/* Logo — always links back to Home */}
        <Link
          to="/"
          style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: '1.25rem',
            fontWeight: 800,
            color: '#ffffff',
            letterSpacing: '-0.02em',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            textDecoration: 'none',
          }}
        >
          <div
            style={{
              width: '32px',
              height: '32px',
              borderRadius: 'var(--radius-sm)',
              background: 'linear-gradient(135deg, #10b981 0%, #06b6d4 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 15px rgba(16, 185, 129, 0.4)',
            }}
          >
            <Cpu size={18} color="#06090e" strokeWidth={2.5} />
          </div>
          <span>Jayant Chopra<span style={{ color: 'var(--accent-pcb)' }}>.</span></span>
        </Link>

        {/* Desktop Nav — Home · Projects · About */}
        <nav
          className="desktop-nav"
          style={{
            display: 'none',
            alignItems: 'center',
            gap: '0.25rem',
            padding: '0.35rem 0.6rem',
            borderRadius: 'var(--radius-full)',
            background: 'rgba(11, 17, 25, 0.85)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(16, 185, 129, 0.2)',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.5)',
          }}
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.to}
              end={link.to === '/'}
              style={({ isActive }) => ({
                fontSize: '0.86rem',
                fontFamily: 'var(--font-sans)',
                fontWeight: isActive ? 700 : 600,
                color: isActive ? '#ffffff' : 'var(--text-muted)',
                padding: '0.38rem 0.9rem',
                borderRadius: 'var(--radius-full)',
                background: isActive ? 'rgba(16, 185, 129, 0.12)' : 'transparent',
                border: isActive ? '1px solid rgba(16, 185, 129, 0.28)' : '1px solid transparent',
                transition: 'all 0.18s ease',
                textDecoration: 'none',
              })}
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* Action Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>

          {/* Resume — primary action */}
          <Magnetic distance={0.2}>
            <a
              href="/Jayant_Chopra_CV.pdf"
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
              style={{ padding: '0.42rem 1rem', fontSize: '0.82rem' }}
            >
              <FileText size={14} />
              <span>Resume</span>
              <ArrowUpRight size={12} style={{ opacity: 0.85 }} />
            </a>
          </Magnetic>

          {/* GitHub */}
          <Magnetic distance={0.2}>
            <a
              href="https://github.com/Jayant-devs"
              target="_blank"
              rel="noreferrer"
              className="btn-outline navbar-github"
              style={{ padding: '0.42rem 0.9rem', fontSize: '0.82rem' }}
            >
              <Github size={14} />
              <span>GitHub</span>
              <ArrowUpRight size={12} style={{ opacity: 0.7 }} />
            </a>
          </Magnetic>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              display: 'flex',
              padding: '0.5rem',
              color: 'var(--text-main)',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid rgba(16, 185, 129, 0.3)',
              background: '#0d1624',
              cursor: 'pointer',
            }}
            aria-label="Toggle Navigation Menu"
            className="mobile-menu-btn"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            style={{
              background: '#080d16',
              borderBottom: '1px solid rgba(16, 185, 129, 0.2)',
              overflow: 'hidden',
            }}
          >
            <div className="container" style={{ padding: '1.5rem 0', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.to}
                  end={link.to === '/'}
                  onClick={() => setMobileMenuOpen(false)}
                  style={({ isActive }) => ({
                    fontSize: '1.05rem',
                    fontWeight: isActive ? 700 : 600,
                    color: isActive ? 'var(--accent-pcb)' : 'var(--text-main)',
                    padding: '0.6rem 0.5rem',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
                    textDecoration: 'none',
                    display: 'block',
                  })}
                >
                  {link.name}
                </NavLink>
              ))}

              <a
                href="/Jayant_Chopra_CV.pdf"
                target="_blank"
                rel="noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontSize: '1.05rem',
                  fontWeight: 700,
                  color: 'var(--accent-pcb)',
                  padding: '0.65rem 0.5rem',
                  marginTop: '0.35rem',
                  textDecoration: 'none',
                }}
              >
                <FileText size={16} />
                Resume ↗
              </a>

              <a
                href="https://github.com/Jayant-devs"
                target="_blank"
                rel="noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontSize: '1.05rem',
                  fontWeight: 600,
                  color: 'var(--text-muted)',
                  padding: '0.65rem 0.5rem',
                  textDecoration: 'none',
                }}
              >
                <Github size={16} />
                GitHub ↗
              </a>

              <a
                href="https://www.linkedin.com/in/jayantchopra/"
                target="_blank"
                rel="noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontSize: '1.05rem',
                  fontWeight: 600,
                  color: 'var(--text-muted)',
                  padding: '0.65rem 0.5rem',
                  textDecoration: 'none',
                }}
              >
                <Linkedin size={16} color="#06b6d4" />
                LinkedIn ↗
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (min-width: 960px) {
          .desktop-nav { display: flex !important; }
          .mobile-menu-btn { display: none !important; }
          .navbar-github { display: inline-flex !important; }
        }
        @media (max-width: 959px) {
          .navbar-github { display: none !important; }
        }
      `}</style>
    </header>
  );
}
