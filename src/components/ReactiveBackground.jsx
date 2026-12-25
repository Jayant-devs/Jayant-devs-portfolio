import React, { useEffect, useRef } from 'react';

export default function ReactiveBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const gridCanvas = document.createElement('canvas');
    const gridCtx = gridCanvas.getContext('2d');

    let animationFrameId = 0;
    let width = 0;
    let height = 0;

    const buildGrid = () => {
      width = canvas.width = gridCanvas.width = window.innerWidth;
      height = canvas.height = gridCanvas.height = window.innerHeight;
      if (!gridCtx) return;
      gridCtx.clearRect(0, 0, width, height);
      const gridSize = 48;
      gridCtx.strokeStyle = 'rgba(16, 185, 129, 0.035)';
      gridCtx.lineWidth = 1;
      gridCtx.beginPath();
      for (let x = 0; x < width; x += gridSize) {
        gridCtx.moveTo(x, 0);
        gridCtx.lineTo(x, height);
      }
      for (let y = 0; y < height; y += gridSize) {
        gridCtx.moveTo(0, y);
        gridCtx.lineTo(width, y);
      }
      gridCtx.stroke();
    };

    buildGrid();
    window.addEventListener('resize', buildGrid);

    const mouse = {
      x: width / 2,
      y: height / 2,
      targetX: width / 2,
      targetY: height / 2,
    };

    const handleMouseMove = (e) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    let scrollY = window.scrollY;
    const handleScroll = () => {
      scrollY = window.scrollY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    const labels = [
      { text: 'STM32F446RE', x: 0.12, y: 0.2 },
      { text: 'SPI2 // DMA', x: 0.82, y: 0.15 },
      { text: '74HC595 + MOSFET', x: 0.78, y: 0.65 },
      { text: '171.6 mA BIAS', x: 0.15, y: 0.75 },
      { text: '32.768 kHz LSE', x: 0.88, y: 0.45 },
      { text: 'MQTT / JSON', x: 0.35, y: 0.88 },
    ];

    const traceColors = [
      { core: '#10b981', glow: 'rgba(16, 185, 129, 0.22)' },
      { core: '#06b6d4', glow: 'rgba(6, 182, 212, 0.22)' },
      { core: '#f59e0b', glow: 'rgba(245, 158, 11, 0.22)' },
    ];

    const traces = Array.from({ length: 14 }).map(() => {
      const palette = traceColors[Math.floor(Math.random() * traceColors.length)];
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        length: Math.random() * 200 + 100,
        direction: Math.random() > 0.5 ? 'horizontal' : 'vertical',
        speed: Math.random() * 1.4 + 0.7,
        pulsePos: Math.random() * 100,
        core: palette.core,
        glow: palette.glow,
      };
    });

    let tick = 0;
    const render = () => {
      if (document.hidden) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      tick += 0.015;
      mouse.x += (mouse.targetX - mouse.x) * 0.06;
      mouse.y += (mouse.targetY - mouse.y) * 0.06;

      ctx.clearRect(0, 0, width, height);

      // 1. Pre-rendered laboratory grid (single blit instead of 60+ path strokes/frame)
      ctx.drawImage(gridCanvas, 0, 0);

      // 2. Oscilloscope background waveform
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.06)';
      ctx.lineWidth = 1.5;
      const waveY = height * 0.45 + Math.sin(scrollY * 0.002) * 40;
      for (let x = 0; x < width; x += 18) {
        const y = waveY + Math.sin(x * 0.015 + tick + mouse.x * 0.001) * 30 + Math.sin(x * 0.03 - tick * 0.5) * 15;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // 3. PCB traces & pulses (cheap halo circle instead of expensive shadowBlur)
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
      ctx.lineWidth = 1.2;
      for (let i = 0; i < traces.length; i++) {
        const trace = traces[i];
        trace.pulsePos += trace.speed;
        if (trace.pulsePos > trace.length) {
          trace.pulsePos = 0;
          trace.x = Math.random() * width;
          trace.y = Math.random() * height;
        }

        const px = trace.direction === 'horizontal' ? trace.x + trace.pulsePos : trace.x;
        const py = trace.direction === 'horizontal' ? trace.y : trace.y + trace.pulsePos;

        ctx.beginPath();
        if (trace.direction === 'horizontal') {
          ctx.moveTo(trace.x, trace.y);
          ctx.lineTo(trace.x + trace.length, trace.y);
        } else {
          ctx.moveTo(trace.x, trace.y);
          ctx.lineTo(trace.x, trace.y + trace.length);
        }
        ctx.stroke();

        ctx.fillStyle = trace.glow;
        ctx.beginPath();
        ctx.arc(px, py, 6, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = trace.core;
        ctx.beginPath();
        ctx.arc(px, py, 2, 0, Math.PI * 2);
        ctx.fill();
      }

      // 4. Low-density technical labels
      ctx.font = '11px "JetBrains Mono", monospace';
      ctx.fillStyle = 'rgba(16, 185, 129, 0.12)';
      for (let i = 0; i < labels.length; i++) {
        const lbl = labels[i];
        ctx.fillText(
          `[${lbl.text}]`,
          width * lbl.x + Math.sin(tick + i) * 15,
          height * lbl.y + Math.cos(tick + i) * 15
        );
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', buildGrid);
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
