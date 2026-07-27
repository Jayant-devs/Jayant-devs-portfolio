import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isPointer, setIsPointer] = useState(false);

  useEffect(() => {
    const onMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });

      // Check if mouse is over interactive element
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

  return (
    <>
      {/* Outer glowing ring */}
      <motion.div
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: isPointer ? 48 : isHovered ? 20 : 36,
          height: isPointer ? 48 : isHovered ? 20 : 36,
          borderRadius: '50%',
          border: isPointer ? '1.5px solid #00f0ff' : '1px solid rgba(255, 255, 255, 0.3)',
          backgroundColor: isPointer ? 'rgba(0, 240, 255, 0.08)' : 'transparent',
          pointerEvents: 'none',
          zIndex: 9999,
          mixBlendMode: 'screen',
        }}
        animate={{
          x: mousePosition.x - (isPointer ? 24 : isHovered ? 10 : 18),
          y: mousePosition.y - (isPointer ? 24 : isHovered ? 10 : 18),
          scale: isHovered ? 0.9 : 1,
        }}
        transition={{
          type: 'spring',
          damping: 28,
          stiffness: 400,
          mass: 0.2,
        }}
      />

      {/* Inner dot */}
      <motion.div
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: 6,
          height: 6,
          borderRadius: '50%',
          backgroundColor: isPointer ? '#00ffaa' : '#00f0ff',
          boxShadow: isPointer ? '0 0 12px #00ffaa' : '0 0 10px #00f0ff',
          pointerEvents: 'none',
          zIndex: 10000,
        }}
        animate={{
          x: mousePosition.x - 3,
          y: mousePosition.y - 3,
        }}
        transition={{
          type: 'spring',
          damping: 40,
          stiffness: 900,
          mass: 0.05,
        }}
      />
    </>
  );
}
