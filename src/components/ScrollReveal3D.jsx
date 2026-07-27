import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

export default function ScrollReveal3D({ children, delay = 0, depth = 35 }) {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'center center'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 300,
    damping: 30,
    restDelta: 0.001,
  });

  // 3D Perspective Scroll Unfolding
  const rotateX = useTransform(smoothProgress, [0, 1], [depth, 0]);
  const opacity = useTransform(smoothProgress, [0, 0.4, 1], [0.1, 0.7, 1]);
  const scale = useTransform(smoothProgress, [0, 1], [0.86, 1]);
  const y = useTransform(smoothProgress, [0, 1], [100, 0]);

  return (
    <motion.div
      ref={containerRef}
      style={{
        perspective: '1200px',
        transformStyle: 'preserve-3d',
        opacity,
        scale,
        y,
        rotateX,
      }}
    >
      {children}
    </motion.div>
  );
}
