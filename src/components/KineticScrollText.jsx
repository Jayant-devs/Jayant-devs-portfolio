import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function KineticScrollText({
  text = 'LEARN → BUILD → MEASURE → DEBUG → REPEAT // EMBEDDED FIRMWARE • HARDWARE • SENSOR FUSION • IOT',
  direction = 1,
}) {
  const { scrollYProgress } = useScroll();
  const x = useTransform(scrollYProgress, [0, 1], [0, direction * -450]);

  return (
    <div
      style={{
        overflow: 'hidden',
        whiteSpace: 'nowrap',
        userSelect: 'none',
        pointerEvents: 'none',
        padding: '1.2rem 0',
        opacity: 0.18,
        borderTop: '1px solid rgba(16, 185, 129, 0.2)',
        borderBottom: '1px solid rgba(16, 185, 129, 0.2)',
        background: '#04070c',
      }}
      aria-hidden="true"
    >
      <motion.div
        style={{
          x,
          display: 'inline-block',
          fontSize: 'clamp(1.8rem, 4vw, 3.2rem)',
          fontWeight: 900,
          fontFamily: 'Space Grotesk, var(--font-mono)',
          letterSpacing: '0.12em',
          color: 'var(--accent-pcb)',
        }}
      >
        {text} &nbsp;///&nbsp; {text} &nbsp;///&nbsp; {text}
      </motion.div>
    </div>
  );
}
