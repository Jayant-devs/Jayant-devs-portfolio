import React from 'react';
import { motion } from 'framer-motion';
import { Award, Cpu } from 'lucide-react';
import profilePhoto from '../assets/profile.jpg';

/**
 * HomeAbout — condensed version used only on the Home page.
 * Shows the signature quote, portrait attribution, and 2 background badges.
 */
export default function HomeAbout() {
  return (
    <section id="about" style={{ padding: '4rem 0', position: 'relative' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ maxWidth: '820px' }}
        >
          <div className="section-kicker">01 — Engineering Philosophy</div>

          {/* Signature Quote with Compact Avatar */}
          <div
            style={{
              margin: '1.25rem 0 1.75rem',
              padding: '1.5rem 1.75rem',
              borderRadius: 'var(--radius-md)',
              background: 'linear-gradient(135deg, rgba(16,185,129,0.1) 0%, rgba(6,182,212,0.1) 100%)',
              border: '1px solid rgba(16,185,129,0.35)',
              boxShadow: '0 8px 25px -5px rgba(16,185,129,0.12)',
            }}
          >
            <p
              style={{
                fontFamily: 'Space Grotesk, var(--font-sans)',
                fontSize: 'clamp(1rem, 2.5vw, 1.2rem)',
                fontWeight: 700,
                color: '#ffffff',
                lineHeight: 1.55,
                marginBottom: '0.75rem',
              }}
            >
              &ldquo;I may not know the solution yet. I know how to find it, implement it, and validate it.&rdquo;
            </p>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.65, marginBottom: '1rem' }}>
              I enjoy understanding systems from the ground up — from reading datasheets and configuring microcontroller peripherals to developing drivers, debugging hardware, and validating performance through measurements.
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', paddingTop: '0.85rem', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
              <div
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '50%',
                  overflow: 'hidden',
                  border: '1.5px solid rgba(16, 185, 129, 0.65)',
                  flexShrink: 0,
                  background: '#05080e',
                }}
              >
                <img
                  src={profilePhoto}
                  alt="Jayant Chopra"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: '50% 18%',
                    transform: 'scale(1.65)',
                    transformOrigin: '49% 18%',
                    display: 'block',
                  }}
                />
              </div>
              <div>
                <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#ffffff' }}>Jayant Chopra</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: '#6ee7b7' }}>
                  Pre-final-year B.Tech. ECE · LNMIIT Jaipur
                </div>
              </div>
            </div>
          </div>

          {/* 2 Experience Badges */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
            <div style={{ padding: '1.1rem', borderRadius: 'var(--radius-md)', background: '#09101b', border: '1px solid rgba(16,185,129,0.25)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: 'var(--accent-pcb)', marginBottom: '0.3rem' }}>
                <Award size={16} />
                <span style={{ fontSize: '0.76rem', fontFamily: 'var(--font-mono)', fontWeight: 700 }}>IIT ROPAR · SUMMER 2026</span>
              </div>
              <span style={{ fontSize: '1rem', fontWeight: 800, color: '#ffffff' }}>AMR Lab Research Intern</span>
            </div>

            <div style={{ padding: '1.1rem', borderRadius: 'var(--radius-md)', background: '#09101b', border: '1px solid rgba(6,182,212,0.25)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: 'var(--accent-cyan)', marginBottom: '0.3rem' }}>
                <Cpu size={16} />
                <span style={{ fontSize: '0.76rem', fontFamily: 'var(--font-mono)', fontWeight: 700 }}>LNMIIT JAIPUR (&apos;28)</span>
              </div>
              <span style={{ fontSize: '1rem', fontWeight: 800, color: '#ffffff' }}>B.Tech. ECE · CGPA 8.06/10</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
