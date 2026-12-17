import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, ArrowUpRight, Github, Linkedin, Check, Copy, Sparkles, Globe } from 'lucide-react';
import Magnetic from './Magnetic';
import profilePhoto from '../assets/profile.jpg';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const email = 'jayantchopra.dev@gmail.com';

  const copyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" style={{ padding: '6.5rem 0 3rem 0', position: 'relative' }}>
      <div className="container">
        <div>
          <div className="section-kicker">09 — Get In Touch</div>
        </div>

        <div
          className="card-solid"
          style={{
            borderRadius: 'var(--radius-lg)',
            padding: 'clamp(2rem, 5vw, 3.5rem)',
            marginTop: '1.5rem',
            position: 'relative',
            borderTop: '3px solid var(--accent-pcb)',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
              <div
                style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '50%',
                  overflow: 'hidden',
                  border: '2px solid rgba(16, 185, 129, 0.7)',
                  boxShadow: '0 0 18px rgba(16, 185, 129, 0.25)',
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
                <div style={{ fontSize: '1.02rem', fontWeight: 800, color: '#ffffff' }}>Jayant Chopra</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: '#6ee7b7' }}>
                  Embedded Systems &amp; Electronics Engineer · Summer 2027 Internships
                </div>
              </div>
            </div>

            <h2
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(2rem, 4.5vw, 3.2rem)',
                fontWeight: 800,
                lineHeight: 1.2,
                letterSpacing: '-0.02em',
                marginBottom: '1.25rem',
                color: '#ffffff',
              }}
            >
              Open to Summer 2027 internships &amp; hardware–firmware builds.
            </h2>

            <p style={{ color: 'var(--text-muted)', fontSize: '1.08rem', maxWidth: '680px', marginBottom: '2.5rem', lineHeight: 1.7 }}>
              Pre-final-year B.Tech. ECE student at LNMIIT Jaipur interested in embedded firmware, microcontroller drivers, real-time sensing, IoT, robotics, and hardware–software integration. Reach out via email or LinkedIn.
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap', marginBottom: '3rem', position: 'relative' }}>
              <Magnetic distance={0.3}>
                <a
                  href={`mailto:${email}`}
                  className="btn-primary"
                  style={{ fontSize: '0.98rem', padding: '0.85rem 1.75rem' }}
                >
                  <Mail size={18} />
                  <span>Email Me</span>
                  <ArrowUpRight size={16} />
                </a>
              </Magnetic>

              <Magnetic distance={0.3}>
                <button
                  onClick={copyEmail}
                  className="btn-outline"
                  style={{ fontSize: '0.95rem', padding: '0.85rem 1.5rem', position: 'relative' }}
                >
                  {copied ? <Check size={18} color="#10b981" /> : <Copy size={18} />}
                  <span>{copied ? 'Copied Email Address!' : 'Copy Email'}</span>

                  <AnimatePresence>
                    {copied && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.5, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: -45 }}
                        exit={{ opacity: 0, scale: 0.5, y: -60 }}
                        style={{
                          position: 'absolute',
                          top: 0,
                          left: '50%',
                          transform: 'translateX(-50%)',
                          padding: '0.4rem 0.85rem',
                          borderRadius: 'var(--radius-sm)',
                          background: '#064e3b',
                          border: '1px solid #10b981',
                          color: '#a7f3d0',
                          fontSize: '0.75rem',
                          fontFamily: 'var(--font-mono)',
                          fontWeight: 700,
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.4rem',
                          boxShadow: '0 4px 12px rgba(16, 185, 129, 0.3)',
                          whiteSpace: 'nowrap',
                          pointerEvents: 'none',
                        }}
                      >
                        <Sparkles size={14} />
                        <span>Copied to Clipboard!</span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              </Magnetic>

              <Magnetic distance={0.3}>
                <a
                  href="https://www.linkedin.com/in/jayantchopra/"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline"
                  style={{ fontSize: '0.95rem', padding: '0.85rem 1.5rem', borderColor: 'rgba(6, 182, 212, 0.35)' }}
                >
                  <Linkedin size={18} color="#06b6d4" />
                  <span>LinkedIn Profile</span>
                </a>
              </Magnetic>
            </div>
          </div>

          {/* Social Links Sub-Bar */}
          <div
            style={{
              paddingTop: '1.75rem',
              borderTop: '1px solid rgba(255, 255, 255, 0.08)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1rem',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.82rem',
              color: 'var(--text-dim)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
              <span>LNMIIT JAIPUR · B.TECH. ECE (&apos;28)</span>
              <span>MUMBAI / JAIPUR, INDIA</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
              <a
                href="https://github.com/Jayant-devs"
                target="_blank"
                rel="noreferrer"
                style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--text-muted)' }}
              >
                <Github size={14} />
                <span>GITHUB</span>
              </a>

              <a
                href="https://www.linkedin.com/in/jayantchopra/"
                target="_blank"
                rel="noreferrer"
                style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--text-muted)' }}
              >
                <Linkedin size={14} />
                <span>LINKEDIN</span>
              </a>

              <a
                href="https://jayant-chopra.web.app/"
                target="_blank"
                rel="noreferrer"
                style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--text-muted)' }}
              >
                <Globe size={14} />
                <span>LIVE SITE</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
