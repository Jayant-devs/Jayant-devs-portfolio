import React from 'react';
import { motion } from 'framer-motion';
import ProfilePortraitCard from './ProfilePortraitCard';

/**
 * PageHero — heading section used at the top of Projects and About pages.
 * Props: kicker, title (JSX), subtitle, accentColor, showPortrait
 */
export default function PageHero({
  kicker,
  title,
  subtitle,
  accentColor = 'var(--accent-pcb)',
  showPortrait = false,
}) {
  return (
    <section
      style={{
        paddingTop: '8rem',
        paddingBottom: '3.5rem',
        position: 'relative',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      <div className="container">
        <div
          className={showPortrait ? 'hero-layout' : undefined}
          style={
            showPortrait
              ? {
                  display: 'grid',
                  gap: '2.5rem',
                  alignItems: 'center',
                }
              : undefined
          }
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="section-kicker" style={{ color: accentColor }}>
              {kicker}
            </div>
            <h1
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(2.4rem, 5.5vw, 3.85rem)',
                fontWeight: 800,
                letterSpacing: '-0.03em',
                lineHeight: 1.1,
                color: '#ffffff',
                marginTop: '0.5rem',
                marginBottom: subtitle ? '1rem' : 0,
              }}
            >
              {title}
            </h1>
            {subtitle && (
              <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: 1.7, maxWidth: '640px' }}>
                {subtitle}
              </p>
            )}
          </motion.div>

          {showPortrait && (
            <ProfilePortraitCard accentColor={accentColor} maxWidth="300px" delay={0.15} />
          )}
        </div>
      </div>
    </section>
  );
}
