import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { GraduationCap, Rocket, Cpu, Award } from 'lucide-react';
import ScrollReveal3D from './ScrollReveal3D';
import KineticScrollText from './KineticScrollText';

const timelineEvents = [
  {
    year: 'APRIL 2026 — PRESENT',
    title: 'Google Solution Challenge 2026 (National Level)',
    role: 'Developer | GDG on Campus, LNMIIT',
    description: 'Building a Smart EV Charging Allocator for Google’s global student developer competition. Designed priority-based allocation, real-time queue modeling with Firebase, and integrated Gemini API for intelligent decision-making.',
    icon: Award,
    tags: ['Google Solution Challenge', 'GDG LNMIIT', 'Gemini API', 'Firebase', 'Decision Systems'],
    accent: '#3b82f6',
  },
  {
    year: '2025 — 2026',
    title: 'AI Agents & Machine Learning Breakthroughs',
    role: 'AI Systems Engineer',
    description: 'Built OpenCode Agent Environment (local AI tool calling, Ollama LLM orchestration, shell execution) and Frenzi (audio-DNA song recommender across 85K+ tracks).',
    icon: Cpu,
    tags: ['Python', 'Ollama', 'FastAPI', 'faster-whisper', 'Scikit-learn', 'Docker'],
    accent: '#6366f1',
  },
  {
    year: 'AUG 2024 — MAY 2028',
    title: 'The LNM Institute of Information Technology (LNMIIT)',
    role: 'Bachelor of Technology in CSE (CGPA: 6.81)',
    description: 'Pursuing B.Tech in Computer Science & Engineering with a CGPA of 6.81. Coursework: Data Structures & Algorithms, Operating Systems, Computer Architecture, OOP, DBMS.',
    icon: GraduationCap,
    tags: ['LNMIIT', 'B.Tech CSE', 'CGPA 6.81', 'Data Structures & Algorithms', 'DBMS', 'Operating Systems'],
    accent: '#10b981',
  },
];

export default function Timeline() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 70%', 'end 70%'],
  });

  const laserHeight = useSpring(scrollYProgress, {
    stiffness: 300,
    damping: 30,
  });

  const laserScaleY = useTransform(laserHeight, [0, 1], [0, 1]);

  return (
    <section ref={containerRef} id="timeline" style={{ padding: '6.5rem 0', position: 'relative' }}>
      {/* Background Kinetic Text */}
      <KineticScrollText text="GOOGLE SOLUTION CHALLENGE // LNMIIT CSE '28" direction={-1} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: '4rem' }}
        >
          <div className="section-kicker">Experience & Education</div>
          <h2 className="section-title">
            Resume experience & <em>milestones.</em>
          </h2>
        </motion.div>

        <div style={{ position: 'relative', maxWidth: '850px', margin: '0 auto' }}>
          {/* Track Line */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: '20px',
              width: '2px',
              background: '#243044',
            }}
          />

          {/* Laser Beam Line */}
          <motion.div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: '20px',
              width: '2px',
              background: 'linear-gradient(to bottom, #3b82f6 0%, #6366f1 50%, #10b981 100%)',
              scaleY: laserScaleY,
              transformOrigin: 'top',
              boxShadow: '0 0 10px rgba(59, 130, 246, 0.8)',
            }}
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
            {timelineEvents.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <ScrollReveal3D key={item.title} delay={idx * 0.1} depth={30}>
                  <div style={{ display: 'flex', gap: '1.5rem', position: 'relative' }}>
                    {/* Node Circle */}
                    <motion.div
                      whileInView={{ scale: [0.6, 1.2, 1], borderColor: item.accent }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: idx * 0.15 }}
                      style={{
                        width: '42px',
                        height: '42px',
                        borderRadius: '50%',
                        background: '#151d2a',
                        border: '2px solid #243044',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: item.accent,
                        flexShrink: 0,
                        zIndex: 2,
                        boxShadow: `0 0 15px ${item.accent}40`,
                      }}
                    >
                      <IconComp size={20} />
                    </motion.div>

                    {/* Event Card */}
                    <div
                      className="card-solid"
                      style={{
                        flexGrow: 1,
                        padding: '1.75rem',
                        borderRadius: 'var(--radius-lg)',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
                        <span style={{ fontSize: '0.8rem', fontFamily: 'var(--font-mono)', fontWeight: 700, color: item.accent }}>
                          {item.year}
                        </span>
                        <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-dim)' }}>{item.role}</span>
                      </div>

                      <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#ffffff', marginBottom: '0.6rem' }}>
                        {item.title}
                      </h3>

                      <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                        {item.description}
                      </p>

                      <div className="tag-list">
                        {item.tags.map((tag) => (
                          <span key={tag} className="tag-item">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </ScrollReveal3D>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
