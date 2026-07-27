import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Menu, X, ArrowUpRight, FileText } from 'lucide-react';
import Magnetic from './Magnetic';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Selected Work', href: '#work' },
    { name: 'About', href: '#about' },
    { name: 'Roadmap', href: '#timeline' },
    { name: 'LeetCode', href: '#leetcode' },
    { name: 'Capabilities', href: '#capabilities' },
    { name: 'Contact', href: '#contact' },
  ];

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
        background: '#070a12',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
      }}
    >
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Monogram Logo */}
        <a
          href="#top"
          style={{
            fontFamily: 'Plus Jakarta Sans, sans-serif',
            fontSize: '1.35rem',
            fontWeight: 800,
            color: '#ffffff',
            letterSpacing: '-0.03em',
            display: 'flex',
            alignItems: 'center',
            gap: '2px',
          }}
        >
          Aaron Jain<span style={{ color: 'var(--accent-blue)' }}>.</span>
        </a>

        {/* Desktop Nav */}
        <nav
          style={{
            display: 'none',
            alignItems: 'center',
            gap: '1.75rem',
            padding: '0.4rem 1.2rem',
            borderRadius: 'var(--radius-full)',
            background: '#0d121f',
            border: '1px solid rgba(255, 255, 255, 0.08)',
          }}
          className="desktop-nav"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              style={{
                fontSize: '0.88rem',
                fontWeight: 500,
                color: 'var(--text-muted)',
                transition: 'color 0.2s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#ffffff')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Action Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Magnetic distance={0.2}>
            <a
              href="mailto:aaronjain100@gmail.com?subject=Aaron%20Jain%20Resume%20Request"
              className="btn-outline"
              style={{ padding: '0.45rem 0.95rem', fontSize: '0.82rem' }}
            >
              <FileText size={15} />
              <span>Resume</span>
            </a>
          </Magnetic>

          <Magnetic distance={0.2}>
            <a
              href="https://github.com/GoldleoM"
              target="_blank"
              rel="noreferrer"
              className="btn-outline"
              style={{ padding: '0.45rem 0.95rem', fontSize: '0.82rem' }}
            >
              <Github size={15} />
              <span>GitHub</span>
              <ArrowUpRight size={13} style={{ opacity: 0.7 }} />
            </a>
          </Magnetic>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              display: 'flex',
              padding: '0.5rem',
              color: 'var(--text-main)',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              background: '#0d121f',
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
              background: '#070a12',
              borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
              overflow: 'hidden',
            }}
          >
            <div className="container" style={{ padding: '1.5rem 0', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  style={{
                    fontSize: '1.1rem',
                    fontWeight: 600,
                    color: 'var(--text-main)',
                    padding: '0.5rem 0',
                  }}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (min-width: 768px) {
          .desktop-nav { display: flex !important; }
          .mobile-menu-btn { display: none !important; }
        }
      `}</style>
    </header>
  );
}
