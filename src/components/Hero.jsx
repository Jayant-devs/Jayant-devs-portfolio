import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Github, FileText, Cpu, Zap, Activity, Layers, Compass, Clock } from 'lucide-react';
import Magnetic from './Magnetic';
import ProfilePortraitCard from './ProfilePortraitCard';

const techBadges = [
  { label: 'STM32F446RE', icon: Cpu, color: '#10b981' },
  { label: 'SPI / DMA', icon: Zap, color: '#06b6d4' },
  { label: 'I²C / UART', icon: Activity, color: '#3b82f6' },
  { label: 'FreeRTOS / IMU', icon: Compass, color: '#10b981' },
  { label: '2-Layer PCB', icon: Layers, color: '#f59e0b' },
  { label: 'Timers / RTC', icon: Clock, color: '#8b5cf6' },
];

export default function Hero() {
  return (
    <section
      id="top"
      style={{
        minHeight: '94vh',
        paddingTop: '8rem',
        paddingBottom: '4rem',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gap: '2.75rem',
            alignItems: 'center',
          }}
          className="hero-layout"
        >
          {/* Left Column: Engineering Hook & Stack */}
          <div style={{ maxWidth: '820px' }}>
            {/* Live Telemetry Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              style={{ marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}
            >
              <div className="status-pill">
                <span className="status-dot" />
                <span>OPEN TO SUMMER 2027 INTERNSHIPS</span>
              </div>

              <span
                style={{
                  fontSize: '0.84rem',
                  fontFamily: 'var(--font-mono)',
                  color: 'var(--text-dim)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                }}
              >
                LNMIIT B.Tech. ECE (&apos;28) · CGPA 8.06/10 · IIT Ropar Research Intern
              </span>
            </motion.div>

            {/* Name and Role Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(2.6rem, 5.8vw, 4.4rem)',
                fontWeight: 800,
                lineHeight: 1.08,
                letterSpacing: '-0.03em',
                marginBottom: '1rem',
                color: '#ffffff',
              }}
            >
              Jayant Chopra
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              style={{
                fontSize: 'clamp(1.25rem, 2.8vw, 1.85rem)',
                fontWeight: 700,
                fontFamily: 'var(--font-display)',
                background: 'linear-gradient(90deg, #10b981 0%, #06b6d4 50%, #3b82f6 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                marginBottom: '1.25rem',
              }}
            >
              Embedded Systems &amp; Electronics Engineer
            </motion.div>

            {/* Core Hook Statement */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              style={{
                fontSize: 'clamp(1.1rem, 2vw, 1.35rem)',
                fontWeight: 500,
                color: 'var(--text-main)',
                lineHeight: 1.5,
                marginBottom: '1rem',
              }}
            >
              I build systems where <strong>hardware</strong>, <strong>firmware</strong>, and <strong>real-world signals</strong> meet.
            </motion.p>

            {/* Secondary Domain Line */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.92rem',
                color: 'var(--accent-pcb)',
                letterSpacing: '0.04em',
                marginBottom: '2rem',
              }}
            >
              Embedded Firmware • Hardware–Software Integration • Real-Time Sensing • Robotics &amp; IoT
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                flexWrap: 'wrap',
                marginBottom: '3rem',
              }}
            >
              <Magnetic distance={0.25}>
                <a href="#featured" className="btn-primary">
                  <span>Explore Projects</span>
                  <ArrowDown size={17} />
                </a>
              </Magnetic>

              <Magnetic distance={0.25}>
                <a
                  href="https://github.com/Jayant-devs"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline"
                >
                  <Github size={17} />
                  <span>View GitHub</span>
                </a>
              </Magnetic>

              <Magnetic distance={0.25}>
                <a
                  href="/Jayant_Chopra_CV.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline"
                  style={{ borderColor: 'rgba(16, 185, 129, 0.35)' }}
                >
                  <FileText size={17} color="var(--accent-pcb)" />
                  <span>View Resume</span>
                  <span style={{ fontSize: '0.85rem', opacity: 0.75 }}>↗</span>
                </a>
              </Magnetic>
            </motion.div>

            {/* Hardware Stack Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.65rem',
                alignItems: 'center',
              }}
            >
              <span style={{ fontSize: '0.78rem', fontFamily: 'var(--font-mono)', color: 'var(--text-dim)', marginRight: '0.3rem' }}>
                CORE STACK:
              </span>
              {techBadges.map((badge) => (
                <motion.div
                  key={badge.label}
                  whileHover={{ scale: 1.05, y: -2 }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    padding: '0.35rem 0.75rem',
                    borderRadius: 'var(--radius-sm)',
                    background: '#09111c',
                    border: `1px solid ${badge.color}40`,
                    color: '#f1f5f9',
                    fontSize: '0.8rem',
                    fontFamily: 'var(--font-mono)',
                    boxShadow: `0 2px 10px -2px ${badge.color}25`,
                  }}
                >
                  <badge.icon size={13} color={badge.color} />
                  <span>{badge.label}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Framed Lab Portrait Card */}
          <ProfilePortraitCard />
        </div>
      </div>
    </section>
  );
}
