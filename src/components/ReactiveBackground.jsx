import React, { useEffect, useRef } from 'react';

export default function ReactiveBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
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
      vx: 0,
      vy: 0,
      prevX: width / 2,
      prevY: height / 2,
    };

    const handleMouseMove = (e) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Scroll Tracking
    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      scrollVelocity = currentScrollY - lastScrollY;
      lastScrollY = currentScrollY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Interactive Starfield Setup
    const STAR_COUNT = 160;
    const stars = Array.from({ length: STAR_COUNT }).map(() => ({
      x: Math.random() * width,
      y: Math.random() * height,
      baseX: Math.random() * width,
      baseY: Math.random() * height,
      z: Math.random() * 0.8 + 0.2, // depth factor
      radius: Math.random() * 1.5 + 0.5,
      alpha: Math.random() * 0.7 + 0.3,
      color: Math.random() > 0.3 ? '#60a5fa' : '#a7f3d0',
    }));

    // Passing Parallax Planets
    const planets = [
      { x: width * 0.8, y: height * 0.25, baseR: 45, r: 45, speed: 0.15, color: '#3b82f6', ring: true },
      { x: width * 0.15, y: height * 0.65, baseR: 35, r: 35, speed: 0.25, color: '#6366f1', ring: false },
      { x: width * 0.85, y: height * 0.82, baseR: 28, r: 28, speed: 0.35, color: '#10b981', ring: true },
    ];

    // Flying Space Rocket Trajectory
    const rocket = {
      x: width * 0.2,
      y: height * 0.7,
      vx: 1.8,
      vy: -0.6,
      angle: -0.3,
      targetAngle: -0.3,
    };

    // Cursor Energy Particles
    const cursorParticles = [];

    // Main Render Loop
    const render = () => {
      // Interpolate mouse coordinates (lerp)
      mouse.vx = mouse.targetX - mouse.prevX;
      mouse.vy = mouse.targetY - mouse.prevY;
      mouse.x += (mouse.targetX - mouse.x) * 0.08;
      mouse.y += (mouse.targetY - mouse.y) * 0.08;
      mouse.prevX = mouse.x;
      mouse.prevY = mouse.y;

      // Decay scroll velocity
      scrollVelocity *= 0.92;

      ctx.clearRect(0, 0, width, height);

      // 1. Subtle Parallax Grid Shift based on mouse movement
      const gridOffsetX = (mouse.x - width / 2) * 0.03;
      const gridOffsetY = (mouse.y - height / 2) * 0.03;

      ctx.strokeStyle = 'rgba(30, 41, 59, 0.25)';
      ctx.lineWidth = 1;

      const gridSize = 80;
      for (let x = (gridOffsetX % gridSize) - gridSize; x < width + gridSize; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = (gridOffsetY % gridSize) - gridSize; y < height + gridSize; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // 2. Render Passing Parallax Planets (shifting with cursor & scroll)
      planets.forEach((p) => {
        p.y -= p.speed + Math.abs(scrollVelocity) * 0.05;
        if (p.y < -100) {
          p.y = height + 100;
          p.x = Math.random() * width;
        }

        const planetShiftX = p.x + (mouse.x - width / 2) * p.speed * 0.15;
        const planetShiftY = p.y + (mouse.y - height / 2) * p.speed * 0.15;

        // Draw Planet Body
        ctx.save();
        ctx.beginPath();
        ctx.arc(planetShiftX, planetShiftY, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.22;
        ctx.fill();

        if (p.ring) {
          ctx.beginPath();
          ctx.ellipse(planetShiftX, planetShiftY, p.r * 1.8, p.r * 0.4, Math.PI / 6, 0, Math.PI * 2);
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 2;
          ctx.globalAlpha = 0.35;
          ctx.stroke();
        }
        ctx.restore();
      });

      // 3. Render Stars with Mouse Magnetic Gravity Attraction
      stars.forEach((s) => {
        // Scroll drift
        s.y += (0.2 + scrollVelocity * 0.08) * s.z;
        if (s.y > height) s.y = 0;
        if (s.y < 0) s.y = height;

        // Calculate distance from cursor
        const dx = mouse.x - s.x;
        const dy = mouse.y - s.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const maxDist = 180;

        let renderX = s.x + (mouse.x - width / 2) * s.z * 0.04;
        let renderY = s.y + (mouse.y - height / 2) * s.z * 0.04;

        // Magnetic Cursor Pull
        if (dist < maxDist) {
          const force = (1 - dist / maxDist) * 25 * s.z;
          renderX += (dx / dist) * force;
          renderY += (dy / dist) * force;
        }

        // Draw Star
        ctx.save();
        ctx.beginPath();
        ctx.arc(renderX, renderY, s.radius * (dist < maxDist ? 1.5 : 1), 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.globalAlpha = s.alpha * (dist < maxDist ? 0.9 : 0.5);
        ctx.fill();
        ctx.restore();
      });

      // 4. Cursor Energy Emission Particles
      if (Math.abs(mouse.vx) > 0.5 || Math.abs(mouse.vy) > 0.5) {
        cursorParticles.push({
          x: mouse.x,
          y: mouse.y,
          vx: (Math.random() - 0.5) * 1.5 - mouse.vx * 0.1,
          vy: (Math.random() - 0.5) * 1.5 - mouse.vy * 0.1,
          life: 1.0,
          size: Math.random() * 3 + 1.5,
          color: Math.random() > 0.5 ? '#3b82f6' : '#60a5fa',
        });
      }

      for (let i = cursorParticles.length - 1; i >= 0; i--) {
        const p = cursorParticles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.035;

        if (p.life <= 0) {
          cursorParticles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.life * 0.6;
        ctx.fill();
        ctx.restore();
      }

      // 5. Flying Rocket Steering towards cursor
      rocket.x += rocket.vx + (mouse.x - width / 2) * 0.001;
      rocket.y += rocket.vy + (mouse.y - height / 2) * 0.001;

      // Wrap rocket around screen bounds
      if (rocket.x > width + 80) {
        rocket.x = -80;
        rocket.y = Math.random() * (height * 0.6) + height * 0.2;
      }
      if (rocket.y < -80) {
        rocket.y = height + 80;
      }

      // Steer rocket pitch towards mouse position
      const rocketDx = mouse.x - rocket.x;
      const rocketDy = mouse.y - rocket.y;
      rocket.targetAngle = Math.atan2(rocketDy, rocketDx) * 0.3 - 0.2;
      rocket.angle += (rocket.targetAngle - rocket.angle) * 0.05;

      // Draw Flying Rocket & Flame Thruster
      ctx.save();
      ctx.translate(rocket.x, rocket.y);
      ctx.rotate(rocket.angle);

      // Rocket Exhaust Flame
      const flameLen = 25 + Math.random() * 15 + Math.abs(scrollVelocity) * 0.8;
      const gradient = ctx.createLinearGradient(-flameLen, 0, 0, 0);
      gradient.addColorStop(0, 'rgba(239, 68, 68, 0)');
      gradient.addColorStop(0.5, 'rgba(245, 158, 11, 0.8)');
      gradient.addColorStop(1, 'rgba(59, 130, 246, 0.9)');

      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-flameLen, -5);
      ctx.lineTo(-flameLen, 5);
      ctx.closePath();
      ctx.fillStyle = gradient;
      ctx.fill();

      // Rocket Ship Silhouette
      ctx.beginPath();
      ctx.moveTo(18, 0);
      ctx.lineTo(-12, -7);
      ctx.lineTo(-8, 0);
      ctx.lineTo(-12, 7);
      ctx.closePath();
      ctx.fillStyle = '#ffffff';
      ctx.fill();

      ctx.beginPath();
      ctx.arc(4, 0, 3, 0, Math.PI * 2);
      ctx.fillStyle = '#3b82f6';
      ctx.fill();

      ctx.restore();

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animationFrameId);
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
