import React from 'react';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import profilePhoto from '../assets/profile.jpg';

/**
 * ProfilePortraitCard — reusable framed upper-body portrait card used in Hero and About PageHero.
 */
export default function ProfilePortraitCard({
  accentColor = 'var(--accent-pcb)',
  maxWidth = '340px',
  delay = 0.25,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.55, delay }}
      style={{ width: '100%', maxWidth, margin: '0 auto' }}
    >
      <div
        className="card-solid"
        style={{
          padding: '0.85rem',
          borderRadius: 'var(--radius-lg)',
          background: '#09101b',
          border: '1px solid rgba(16, 185, 129, 0.35)',
          borderTop: `3px solid ${accentColor}`,
          boxShadow: '0 24px 55px -15px rgba(0, 0, 0, 0.85), 0 0 35px -8px rgba(6, 182, 212, 0.2)',
        }}
      >
        {/* Top Telemetry Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '0.7rem',
            padding: '0 0.2rem',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              fontWeight: 700,
              color: '#6ee7b7',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
            }}
          >
            <span className="status-dot" style={{ width: '7px', height: '7px' }} />
            PROFILE // ECE &apos;28
          </span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-dim)' }}>
            CGPA 8.06
          </span>
        </div>

        {/* Upper-Body Cropped Portrait Frame */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            aspectRatio: '1 / 1.05',
            borderRadius: 'var(--radius-md)',
            overflow: 'hidden',
            border: '1px solid rgba(6, 182, 212, 0.25)',
            background: '#05080e',
          }}
        >
          <img
            src={profilePhoto}
            alt="Jayant Chopra — Embedded Systems & Electronics Engineer"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: '50% 10%',
              transform: 'scale(1.22)',
              transformOrigin: '50% 12%',
              display: 'block',
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(180deg, rgba(6,9,14,0) 62%, rgba(6,9,14,0.88) 100%)',
              pointerEvents: 'none',
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: '0.7rem',
              left: '0.75rem',
              right: '0.75rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.5rem',
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                fontWeight: 700,
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
              }}
            >
              <MapPin size={12} color="#10b981" />
              Mumbai / Jaipur, IN
            </span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: '#06b6d4', fontWeight: 700 }}>
              STM32 · ESP32
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
