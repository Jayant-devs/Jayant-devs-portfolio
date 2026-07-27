import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Terminal, Rocket, ShieldCheck, Zap } from 'lucide-react';

export default function EasterEggs() {
  const [konamiUnlocked, setKonamiUnlocked] = useState(false);
  const [activeToast, setActiveToast] = useState(null);

  // Konami Code Sequence: Up Up Down Down Left Right Left Right B A
  useEffect(() => {
    const konamiCode = [
      'ArrowUp',
      'ArrowUp',
      'ArrowDown',
      'ArrowDown',
      'ArrowLeft',
      'ArrowRight',
      'ArrowLeft',
      'ArrowRight',
      'b',
      'a',
    ];
    let keyIndex = 0;

    const handleKeyDown = (e) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (key === konamiCode[keyIndex].toLowerCase()) {
        keyIndex++;
        if (keyIndex === konamiCode.length) {
          setKonamiUnlocked(true);
          setActiveToast({
            title: 'HYPERDRIVE PROTOCOL UNLOCKED! 🚀',
            subtitle: 'You entered the Konami Code! Rocket thrusters set to 200%.',
            icon: Rocket,
            color: '#3b82f6',
          });
          keyIndex = 0;
        }
      } else {
        keyIndex = 0;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Listen for custom profile headshot clicks event
  useEffect(() => {
    const handleProfileEgg = () => {
      setActiveToast({
        title: 'JARVIS PROTOCOL ACTIVATED 🎙️',
        subtitle: '"At your service, boss. System performance: 100%."',
        icon: Zap,
        color: '#10b981',
      });
    };

    window.addEventListener('profileHeadshotClickEgg', handleProfileEgg);
    return () => window.removeEventListener('profileHeadshotClickEgg', handleProfileEgg);
  }, []);

  return (
    <AnimatePresence>
      {activeToast && (
        <motion.div
          initial={{ opacity: 0, y: -50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -30, scale: 0.9 }}
          transition={{ type: 'spring', stiffness: 400, damping: 25 }}
          style={{
            position: 'fixed',
            top: '5rem',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 9999,
            padding: '1rem 1.75rem',
            borderRadius: 'var(--radius-lg)',
            background: '#111827',
            border: `1.5px solid ${activeToast.color}`,
            boxShadow: `0 15px 40px -10px ${activeToast.color}60`,
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            cursor: 'pointer',
          }}
          onClick={() => setActiveToast(null)}
        >
          <div
            style={{
              padding: '0.6rem',
              borderRadius: 'var(--radius-sm)',
              background: '#151d2a',
              color: activeToast.color,
            }}
          >
            <activeToast.icon size={24} />
          </div>

          <div>
            <h4 style={{ fontSize: '1rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.15rem' }}>
              {activeToast.title}
            </h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{activeToast.subtitle}</p>
          </div>

          <span
            style={{
              fontSize: '0.72rem',
              fontFamily: 'var(--font-mono)',
              color: 'var(--text-dim)',
              marginLeft: '0.5rem',
            }}
          >
            [Click to close]
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
