import React from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

export default function KineticScrollText({ text = 'AARON JAIN // AI SYSTEMS & MACHINE LEARNING', direction = 1 }) {
  const { scrollY } = useScroll();

  const rawX = useTransform(scrollY, (value) => value * 0.25 * direction);
  const smoothX = useSpring(rawX, { stiffness: 200, damping: 25 });

  return (
    <div
      style={{
        position: 'absolute',
        top: '10%',
        left: 0,
        right: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 0,
        userSelect: 'none',
      }}
    >
      <motion.div
        style={{
          x: smoothX,
          whiteSpace: 'nowrap',
          fontFamily: 'var(--font-heading)',
          fontSize: 'clamp(4rem, 12vw, 10rem)',
          fontWeight: 900,
          color: 'transparent',
          WebkitTextStroke: '1.5px rgba(255, 255, 255, 0.04)',
          letterSpacing: '-0.04em',
          textTransform: 'uppercase',
        }}
      >
        {text} — {text} — {text}
      </motion.div>
    </div>
  );
}
