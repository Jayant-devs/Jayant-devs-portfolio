import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, ArrowUpRight, Github, Linkedin, Check, Copy, Sparkles } from 'lucide-react';
import Magnetic from './Magnetic';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const email = 'aaronjain100@gmail.com';

  const copyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" style={{ padding: '5.5rem 0 3rem 0', position: 'relative' }}>
      <div className="container">
        <div>
          <div className="section-kicker">04 — Get In Touch</div>
        </div>

        <div
          className="card-solid"
          style={{
            borderRadius: 'var(--radius-lg)',
            padding: 'clamp(2rem, 5vw, 3.5rem)',
            marginTop: '1.5rem',
            position: 'relative',
          }}
        >
          <div>
            <h2
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(2rem, 4.5vw, 3.2rem)',
                fontWeight: 800,
                lineHeight: 1.2,
                letterSpacing: '-0.02em',
                marginBottom: '1.5rem',
                color: '#ffffff',
              }}
            >
              Interested in working together or <br />
              discussing AI & machine learning systems?
            </h2>

            <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', maxWidth: '580px', marginBottom: '2.5rem' }}>
              Feel free to reach out via email or connect on LinkedIn and GitHub.
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap', marginBottom: '3rem', position: 'relative' }}>
              <Magnetic distance={0.3}>
                <a
                  href={`mailto:${email}`}
                  className="btn-primary"
                  style={{ fontSize: '1rem', padding: '0.85rem 1.75rem' }}
                >
                  <Mail size={18} />
                  <span>{email}</span>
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
            </div>
          </div>

          {/* Footer Bar */}
          <div
            style={{
              paddingTop: '1.75rem',
              borderTop: '1px solid var(--border-color)',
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
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
              <span>JAIPUR, INDIA</span>
              <span>© {new Date().getFullYear()} AARON JAIN</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
              <a
                href="https://github.com/GoldleoM"
                target="_blank"
                rel="noreferrer"
                style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--text-muted)' }}
              >
                <Github size={14} />
                <span>GITHUB</span>
              </a>

              <a
                href="https://www.linkedin.com/in/aaron-jain"
                target="_blank"
                rel="noreferrer"
                style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--text-muted)' }}
              >
                <Linkedin size={14} />
                <span>LINKEDIN</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
