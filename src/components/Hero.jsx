import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Linkedin, Github, MapPin, GraduationCap } from 'lucide-react';
import profileImg from '../assets/profile.jpg';
import Magnetic from './Magnetic';

const titleWords = ['Engineering', 'Intelligent', 'Systems', 'for', 'Impact.'];

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const wordVariants = {
    hidden: { opacity: 0, y: 30, rotateX: -30 },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 24,
      },
    },
  };

  return (
    <section
      id="top"
      style={{
        minHeight: '92vh',
        paddingTop: '7.5rem',
        paddingBottom: '4rem',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '3.5rem',
            alignItems: 'center',
          }}
          className="hero-grid"
        >
          {/* Text Column */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              style={{ marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}
            >
              <motion.div
                className="status-pill"
                whileHover={{ scale: 1.05 }}
                transition={{ type: 'spring', stiffness: 400 }}
              >
                <span className="status-dot" />
                <span>Available for AI/ML Opportunities</span>
              </motion.div>

              <span style={{ fontSize: '0.85rem', color: 'var(--text-dim)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <MapPin size={14} color="var(--accent-blue)" />
                Jaipur, India
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(2.4rem, 5.5vw, 4.2rem)',
                fontWeight: 800,
                lineHeight: 1.12,
                letterSpacing: '-0.03em',
                marginBottom: '1.25rem',
                color: '#ffffff',
              }}
            >
              Aaron Jain
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0.4rem 0.75rem',
                  fontSize: 'clamp(1.5rem, 3.5vw, 2.4rem)',
                  fontWeight: 700,
                  color: 'var(--text-muted)',
                  marginTop: '0.4rem',
                  perspective: '1000px',
                }}
              >
                {titleWords.map((word, i) => (
                  <motion.span
                    key={i}
                    variants={wordVariants}
                    style={{
                      display: 'inline-block',
                      color: word === 'Intelligent' || word === 'Impact.' ? '#ffffff' : 'var(--text-muted)',
                      textDecoration: word === 'Impact.' ? 'underline decoration-blue-500 decoration-2' : 'none',
                    }}
                  >
                    {word}
                  </motion.span>
                ))}
              </motion.div>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              style={{
                fontSize: 'clamp(1.02rem, 1.8vw, 1.15rem)',
                color: 'var(--text-muted)',
                maxWidth: '600px',
                lineHeight: 1.65,
                marginBottom: '2rem',
              }}
            >
              Computer Science student at LNMIIT (CSE ’28) building production-focused AI systems, low-latency local voice assistants, and audio vector recommendation engines.
            </motion.p>

            {/* CTAs with Magnetic Animation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}
            >
              <Magnetic distance={0.3}>
                <a href="#work" className="btn-primary">
                  <span>View Selected Work</span>
                  <ArrowDown size={18} />
                </a>
              </Magnetic>

              <Magnetic distance={0.25}>
                <a
                  href="https://github.com/GoldleoM"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline"
                >
                  <Github size={18} />
                  <span>GitHub</span>
                </a>
              </Magnetic>

              <Magnetic distance={0.25}>
                <a
                  href="https://www.linkedin.com/in/aaron-jain"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline"
                >
                  <Linkedin size={18} />
                  <span>LinkedIn</span>
                </a>
              </Magnetic>
            </motion.div>

            {/* Quick Metrics Bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              style={{
                marginTop: '3rem',
                paddingTop: '1.5rem',
                borderTop: '1px solid var(--border-color)',
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '1.5rem',
                maxWidth: '540px',
              }}
            >
              <motion.div whileHover={{ y: -3 }} transition={{ type: 'spring' }}>
                <span style={{ fontSize: '1.5rem', fontWeight: 800, color: '#ffffff', display: 'block' }}>5+</span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-dim)', fontWeight: 500 }}>Production Systems</span>
              </motion.div>
              <motion.div whileHover={{ y: -3 }} transition={{ type: 'spring' }}>
                <span style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--accent-blue)', display: 'block' }}>85K+</span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-dim)', fontWeight: 500 }}>Audio Tracks Indexed</span>
              </motion.div>
              <motion.div whileHover={{ y: -3 }} transition={{ type: 'spring' }}>
                <span style={{ fontSize: '1.5rem', fontWeight: 800, color: '#ffffff', display: 'block' }}>2028</span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-dim)', fontWeight: 500 }}>LNMIIT CSE Grad</span>
              </motion.div>
            </motion.div>
          </div>

          {/* Profile Photo Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            style={{
              display: 'flex',
              justifyContent: 'center',
              position: 'relative',
            }}
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                position: 'relative',
                width: '100%',
                maxWidth: '380px',
              }}
            >
              {/* Photo Frame Container - Solid Card */}
              <div
                className="card-solid"
                style={{
                  borderRadius: 'var(--radius-lg)',
                  padding: '12px',
                  overflow: 'hidden',
                }}
              >
                <img
                  src={profileImg}
                  alt="Aaron Jain Portrait"
                  style={{
                    width: '100%',
                    height: '420px',
                    objectFit: 'cover',
                    objectPosition: 'top center',
                    borderRadius: 'calc(var(--radius-lg) - 6px)',
                    display: 'block',
                  }}
                />
              </div>

              {/* Floating Badge */}
              <motion.div
                className="card-solid"
                whileHover={{ scale: 1.05 }}
                transition={{ type: 'spring', stiffness: 400 }}
                style={{
                  position: 'absolute',
                  bottom: '-1.25rem',
                  right: '-1rem',
                  padding: '0.75rem 1.25rem',
                  borderRadius: 'var(--radius-md)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  backgroundColor: '#0d121f',
                }}
              >
                <div
                  style={{
                    padding: '0.4rem',
                    borderRadius: 'var(--radius-sm)',
                    background: '#070a12',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    color: 'var(--accent-blue)',
                  }}
                >
                  <GraduationCap size={20} />
                </div>
                <div>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-dim)', display: 'block', fontWeight: 600 }}>EDUCATION</span>
                  <span style={{ fontSize: '0.88rem', fontWeight: 700, color: '#ffffff' }}>LNMIIT CSE ’28</span>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (min-width: 900px) {
          .hero-grid {
            grid-template-columns: 1.2fr 0.8fr !important;
          }
        }
      `}</style>
    </section>
  );
}
