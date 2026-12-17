import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Zap, Activity, Radio, Sparkles } from 'lucide-react';

export default function EasterEggs() {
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
          setActiveToast({
            title: 'STM32 OVERCLOCK MODE ACTIVATED ⚡',
            subtitle: 'ARM Cortex-M4 PLL boosted to 180 MHz. SPI2 DMA bus speedup primed!',
            icon: Zap,
            color: '#10b981',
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
            background: '#0a101b',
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
              background: '#070c14',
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
            [Click to dismiss]
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
