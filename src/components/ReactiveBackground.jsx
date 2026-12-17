import React, { useEffect, useRef } from 'react';

export default function ReactiveBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Mouse Tracking for dynamic background interaction
    let mouse = {
      x: width / 2,
      y: height / 2,
      targetX: width / 2,
      targetY: height / 2,
    };

    const handleMouseMove = (e) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Scroll Tracking
    let scrollY = window.scrollY;
    const handleScroll = () => {
      scrollY = window.scrollY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Floating Component Labels
    const labels = [
      { text: 'STM32F446RE', x: 0.12, y: 0.2, speed: 0.0003 },
      { text: 'SPI2 // DMA', x: 0.82, y: 0.15, speed: 0.0004 },
      { text: '74HC595 + MOSFET', x: 0.78, y: 0.65, speed: 0.0002 },
      { text: '171.6 mA BIAS', x: 0.15, y: 0.75, speed: 0.0003 },
      { text: '32.768 kHz LSE', x: 0.88, y: 0.45, speed: 0.0005 },
      { text: 'MQTT / JSON', x: 0.35, y: 0.88, speed: 0.0003 },
    ];

    // Signal Traces (PCB lines with moving electron pulses)
    const traceCount = 18;
    const traces = Array.from({ length: traceCount }).map((_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      length: Math.random() * 200 + 100,
      direction: Math.random() > 0.5 ? 'horizontal' : 'vertical',
      speed: Math.random() * 1.5 + 0.8,
      pulsePos: Math.random() * 100,
      color: Math.random() > 0.4 ? '#10b981' : Math.random() > 0.5 ? '#06b6d4' : '#f59e0b',
    }));

    // Render Loop
    let tick = 0;
    const render = () => {
      tick += 0.015;
      mouse.x += (mouse.targetX - mouse.x) * 0.06;
      mouse.y += (mouse.targetY - mouse.y) * 0.06;

      ctx.clearRect(0, 0, width, height);

      // 1. Subtle Laboratory Grid
      const gridSize = 48;
      ctx.strokeStyle = 'rgba(16, 185, 129, 0.035)';
      ctx.lineWidth = 1;

      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // 2. Oscilloscope Background Waveform
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.06)';
      ctx.lineWidth = 1.5;
      const waveY = height * 0.45 + Math.sin(scrollY * 0.002) * 40;
      for (let x = 0; x < width; x += 12) {
        const y = waveY + Math.sin(x * 0.015 + tick + (mouse.x * 0.001)) * 30 + Math.sin(x * 0.03 - tick * 0.5) * 15;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // 3. PCB Traces & Electron Signal Pulses
      traces.forEach((trace) => {
        trace.pulsePos += trace.speed;
        if (trace.pulsePos > trace.length) {
          trace.pulsePos = 0;
          trace.x = Math.random() * width;
          trace.y = Math.random() * height;
        }

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        if (trace.direction === 'horizontal') {
          ctx.moveTo(trace.x, trace.y);
          ctx.lineTo(trace.x + trace.length, trace.y);
          ctx.stroke();

          // Pulse
          ctx.fillStyle = trace.color;
          ctx.shadowColor = trace.color;
          ctx.shadowBlur = 8;
          ctx.beginPath();
          ctx.arc(trace.x + trace.pulsePos, trace.y, 2, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
        } else {
          ctx.moveTo(trace.x, trace.y);
          ctx.lineTo(trace.x, trace.y + trace.length);
          ctx.stroke();

          // Pulse
          ctx.fillStyle = trace.color;
          ctx.shadowColor = trace.color;
          ctx.shadowBlur = 8;
          ctx.beginPath();
          ctx.arc(trace.x, trace.y + trace.pulsePos, 2, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      });

      // 4. Low-density technical labels
      ctx.font = '11px "JetBrains Mono", monospace';
      ctx.fillStyle = 'rgba(16, 185, 129, 0.12)';
      labels.forEach((lbl, i) => {
        const posX = (width * lbl.x) + Math.sin(tick + i) * 15;
        const posY = (height * lbl.y) + Math.cos(tick + i) * 15;
        ctx.fillText(`[${lbl.text}]`, posX, posY);
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  );
}
