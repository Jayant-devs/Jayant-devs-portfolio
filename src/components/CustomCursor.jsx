import React, { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const outerRef = useRef(null);
  const dotRef = useRef(null);
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    // Disable on touch / coarse-pointer devices
    if (window.matchMedia('(pointer: coarse)').matches) {
      setEnabled(false);
      return;
    }

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let isPointer = false;
    let isPressed = false;
    let rafId = 0;

    const updateStyles = () => {
      if (outerRef.current) {
        const size = isPointer ? 44 : isPressed ? 22 : 32;
        outerRef.current.style.width = `${size}px`;
        outerRef.current.style.height = `${size}px`;
        outerRef.current.style.borderColor = isPointer ? '#10b981' : 'rgba(6, 182, 212, 0.45)';
        outerRef.current.style.backgroundColor = isPointer ? 'rgba(16, 185, 129, 0.08)' : 'transparent';
      }
      if (dotRef.current) {
        const color = isPointer ? '#06b6d4' : '#10b981';
        dotRef.current.style.backgroundColor = color;
        dotRef.current.style.boxShadow = isPointer ? '0 0 8px #06b6d4' : '0 0 6px #10b981';
      }
    };

    const render = () => {
      // Dot snaps directly to the real cursor; outer ring eases smoothly with zero React re-renders
      ringX += (targetX - ringX) * 0.28;
      ringY += (targetY - ringY) * 0.28;

      const size = isPointer ? 44 : isPressed ? 22 : 32;
      const half = size * 0.5;
      const scale = isPressed ? 0.9 : 1;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX - 2.5}px, ${targetY - 2.5}px, 0)`;
      }
      if (outerRef.current) {
        outerRef.current.style.transform = `translate3d(${ringX - half}px, ${ringY - half}px, 0) scale(${scale})`;
      }

      rafId = requestAnimationFrame(render);
    };

    const onMouseMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (ringX === -100 && ringY === -100) {
        ringX = targetX;
        ringY = targetY;
      }

      const target = e.target;
      const nextPointer =
        target instanceof Element &&
        Boolean(target.closest('a, button, .interactive'));

      if (nextPointer !== isPointer) {
        isPointer = nextPointer;
        updateStyles();
      }
    };

    const onMouseDown = () => {
      isPressed = true;
      updateStyles();
    };
    const onMouseUp = () => {
      isPressed = false;
      updateStyles();
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown, { passive: true });
    window.addEventListener('mouseup', onMouseUp, { passive: true });

    updateStyles();
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      {/* Outer Probe Crosshair Reticle */}
      <div
        ref={outerRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: 32,
          height: 32,
          borderRadius: '50%',
          border: '1px solid rgba(6, 182, 212, 0.45)',
          backgroundColor: 'transparent',
          pointerEvents: 'none',
          zIndex: 9999,
          willChange: 'transform',
          transform: 'translate3d(-100px, -100px, 0)',
          transition: 'width 0.14s ease, height 0.14s ease, border-color 0.14s ease, background-color 0.14s ease',
        }}
      />

      {/* Center Laser/Probe Pin Dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: 5,
          height: 5,
          borderRadius: '50%',
          backgroundColor: '#10b981',
          boxShadow: '0 0 6px #10b981',
          pointerEvents: 'none',
          zIndex: 10000,
          willChange: 'transform',
          transform: 'translate3d(-100px, -100px, 0)',
        }}
      />
    </>
  );
}
