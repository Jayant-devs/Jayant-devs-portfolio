import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isPointer, setIsPointer] = useState(false);
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    // Disable on touch / small mobile screens
    if (window.matchMedia('(pointer: coarse)').matches) {
      setEnabled(false);
      return;
    }

    const onMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });

      const target = e.target;
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.classList.contains('interactive')
      ) {
        setIsPointer(true);
      } else {
        setIsPointer(false);
      }
    };

    const onMouseDown = () => setIsHovered(true);
    const onMouseUp = () => setIsHovered(false);

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      {/* Outer Probe Crosshair Reticle */}
      <motion.div
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: isPointer ? 44 : isHovered ? 22 : 32,
          height: isPointer ? 44 : isHovered ? 22 : 32,
          borderRadius: '50%',
          border: isPointer ? '1.5px solid #10b981' : '1px solid rgba(6, 182, 212, 0.4)',
          backgroundColor: isPointer ? 'rgba(16, 185, 129, 0.08)' : 'transparent',
          pointerEvents: 'none',
          zIndex: 9999,
          mixBlendMode: 'screen',
        }}
        animate={{
          x: mousePosition.x - (isPointer ? 22 : isHovered ? 11 : 16),
          y: mousePosition.y - (isPointer ? 22 : isHovered ? 11 : 16),
          scale: isHovered ? 0.9 : 1,
        }}
        transition={{
          type: 'spring',
          damping: 30,
          stiffness: 450,
          mass: 0.15,
        }}
      />

      {/* Center Laser/Probe Pin Dot */}
      <motion.div
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: 5,
          height: 5,
          borderRadius: '50%',
          backgroundColor: isPointer ? '#06b6d4' : '#10b981',
          boxShadow: isPointer ? '0 0 10px #06b6d4' : '0 0 8px #10b981',
          pointerEvents: 'none',
          zIndex: 10000,
        }}
        animate={{
          x: mousePosition.x - 2.5,
          y: mousePosition.y - 2.5,
        }}
        transition={{
          type: 'spring',
          damping: 45,
          stiffness: 1000,
          mass: 0.04,
        }}
      />
    </>
  );
}
