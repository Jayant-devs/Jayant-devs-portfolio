import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Activity, Award, Zap, Layers } from 'lucide-react';
import ScrollReveal3D from './ScrollReveal3D';
import profilePhoto from '../assets/profile.jpg';

export default function About() {
  return (
    <section id="about" style={{ padding: '6.5rem 0', position: 'relative' }}>
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '3.5rem',
            alignItems: 'center',
          }}
        >
          {/* Left Column: Visual Laboratory Panel + Portrait */}
          <ScrollReveal3D depth={25}>
            <div style={{ position: 'relative', maxWidth: '440px', margin: '0 auto' }}>
              <div
                className="card-solid"
                style={{
                  padding: '2rem',
                  borderRadius: 'var(--radius-lg)',
                  background: '#09101b',
                  border: '1px solid rgba(16, 185, 129, 0.3)',
                  boxShadow: '0 25px 50px -15px rgba(0, 0, 0, 0.8), 0 0 30px rgba(16, 185, 129, 0.15)',
                }}
              >
                {/* Lab Profile Identity Header */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.85rem',
                    marginBottom: '1.5rem',
                    paddingBottom: '1.1rem',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', minWidth: 0 }}>
                    <div
                      style={{
                        width: '56px',
                        height: '56px',
                        borderRadius: '50%',
                        overflow: 'hidden',
                        border: '2px solid rgba(16, 185, 129, 0.65)',
                        flexShrink: 0,
                        background: '#05080e',
                      }}
                    >
                      <img
                        src={profilePhoto}
                        alt="Jayant Chopra"
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          objectPosition: '50% 18%',
                          transform: 'scale(1.65)',
                          transformOrigin: '49% 18%',
                          display: 'block',
                        }}
                      />
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: '0.98rem', fontWeight: 800, color: '#ffffff', lineHeight: 1.25 }}>
                        Jayant Chopra
                      </div>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: '#6ee7b7', marginTop: '0.18rem' }}>
                        BOTTOM-UP SYSTEMS STACK
                      </div>
                    </div>
                  </div>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-dim)', flexShrink: 0 }}>
                    [ONLINE]
                  </span>
                </div>

                {/* Bottom-Up Stack Visual */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
                  <div style={{ padding: '0.85rem 1rem', borderRadius: 'var(--radius-sm)', background: '#0d1829', border: '1px solid rgba(6, 182, 212, 0.3)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#e2e8f0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Zap size={15} color="#06b6d4" />
                      Sensor Fusion, IoT &amp; Telemetry
                    </span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: '#06b6d4' }}>SYSTEMS</span>
                  </div>

                  <div style={{ padding: '0.85rem 1rem', borderRadius: 'var(--radius-sm)', background: '#0d1829', border: '1px solid rgba(16, 185, 129, 0.3)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#e2e8f0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Cpu size={15} color="#10b981" />
                      Embedded C &amp; STM32 Peripheral Drivers
                    </span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: '#10b981' }}>DMA / RTC</span>
                  </div>

                  <div style={{ padding: '0.85rem 1rem', borderRadius: 'var(--radius-sm)', background: '#0d1829', border: '1px solid rgba(245, 158, 11, 0.3)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#e2e8f0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Layers size={15} color="#f59e0b" />
                      Mixed-Signal Circuits &amp; 2-Layer PCBs
                    </span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: '#f59e0b' }}>ALTIUM</span>
                  </div>

                  <div style={{ padding: '0.85rem 1rem', borderRadius: 'var(--radius-sm)', background: '#0d1829', border: '1px solid rgba(59, 130, 246, 0.3)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#e2e8f0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Activity size={15} color="#3b82f6" />
                      Datasheets, Signals &amp; Bench Measurements
                    </span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: '#3b82f6' }}>SCOPE / DMM</span>
                  </div>
                </div>

                {/* Quote Box */}
                <div
                  style={{
                    padding: '1rem',
                    borderRadius: 'var(--radius-sm)',
                    background: 'rgba(16, 185, 129, 0.08)',
                    borderLeft: '3px solid var(--accent-pcb)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.8rem',
                    color: '#a7f3d0',
                    lineHeight: 1.5,
                  }}
                >
                  LEARN → BUILD → MEASURE → DEBUG → REPEAT
                </div>
              </div>
            </div>
          </ScrollReveal3D>

          {/* Right Column: Bio & Philosophy */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="section-kicker">01 — About &amp; Engineering Philosophy</div>
            <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>
              Understanding systems from the <em>bottom up.</em>
            </h2>

            <p style={{ color: 'var(--text-muted)', fontSize: '1.02rem', lineHeight: 1.75, marginBottom: '1.2rem' }}>
              I am a pre-final-year <strong>Electronics and Communication Engineering</strong> undergraduate at <strong>LNMIIT, Jaipur</strong> (CGPA 8.06/10, expected May 2028), focusing on embedded systems, firmware development, and hardware–software integration.
            </p>

            <p style={{ color: 'var(--text-muted)', fontSize: '1.02rem', lineHeight: 1.75, marginBottom: '1.2rem' }}>
              I enjoy understanding systems from the ground up — from reading datasheets and configuring microcontroller peripherals to developing drivers, debugging hardware, and validating performance through measurements. My experience includes a research internship at <strong>IIT Ropar</strong> and independent STM32- and ESP32-based firmware projects, with strong interest in real-time embedded systems, intelligent sensing, IoT, robotics, and Edge AI.
            </p>

            {/* Signature Quote Callout */}
            <div
              style={{
                margin: '1.5rem 0',
                padding: '1.25rem 1.5rem',
                borderRadius: 'var(--radius-md)',
                background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.12) 0%, rgba(6, 182, 212, 0.12) 100%)',
                border: '1px solid rgba(16, 185, 129, 0.4)',
                boxShadow: '0 8px 25px -5px rgba(16, 185, 129, 0.15)',
              }}
            >
              <p
                style={{
                  fontFamily: 'Space Grotesk, var(--font-sans)',
                  fontSize: '1.12rem',
                  fontWeight: 700,
                  color: '#ffffff',
                  lineHeight: 1.5,
                }}
              >
                “I may not know the solution yet. I know how to find it, implement it, and validate it.”
              </p>
            </div>

            <p style={{ color: 'var(--text-muted)', fontSize: '0.98rem', lineHeight: 1.7, marginBottom: '2rem' }}>
              Open to research and industry internships for <strong>Summer 2027</strong> in embedded firmware, microcontroller driver engineering, real-time sensing, and hardware–software systems.
            </p>

            {/* Quick Experience Badges */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.2rem' }}>
              <div style={{ padding: '1.15rem', borderRadius: 'var(--radius-md)', background: '#09101b', border: '1px solid rgba(16, 185, 129, 0.25)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-pcb)', marginBottom: '0.35rem' }}>
                  <Award size={17} />
                  <span style={{ fontSize: '0.8rem', fontFamily: 'var(--font-mono)', fontWeight: 700 }}>IIT ROPAR · SUMMER 2026</span>
                </div>
                <span style={{ fontSize: '1.05rem', fontWeight: 800, color: '#ffffff' }}>AMR Lab Research Intern</span>
              </div>

              <div style={{ padding: '1.15rem', borderRadius: 'var(--radius-md)', background: '#09101b', border: '1px solid rgba(6, 182, 212, 0.25)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-cyan)', marginBottom: '0.35rem' }}>
                  <Cpu size={17} />
                  <span style={{ fontSize: '0.8rem', fontFamily: 'var(--font-mono)', fontWeight: 700 }}>LNMIIT JAIPUR (&apos;28)</span>
                </div>
                <span style={{ fontSize: '1.05rem', fontWeight: 800, color: '#ffffff' }}>B.Tech. ECE · 8.06 / 10</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
