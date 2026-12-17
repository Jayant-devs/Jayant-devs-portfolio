import React, { useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Eye, Award } from 'lucide-react';
import { timelineEvents, certificationsAndWorkshops } from '../data/timeline';
import { projectsData } from '../data/projects';
import ProjectModal from './ProjectModal';
import KineticScrollText from './KineticScrollText';

export default function Timeline() {
  const containerRef = useRef(null);
  const [selectedProject, setSelectedProject] = useState(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 80%', 'end 70%'],
  });

  const laserHeight = useSpring(scrollYProgress, {
    stiffness: 300,
    damping: 30,
  });

  const laserScaleY = useTransform(laserHeight, [0, 1], [0, 1]);

  const handleOpenCaseStudy = (projectId) => {
    const proj = projectsData.find((p) => p.id === projectId);
    if (proj) {
      setSelectedProject(proj);
    }
  };

  return (
    <section ref={containerRef} id="timeline" style={{ padding: '6.5rem 0', position: 'relative' }}>
      <KineticScrollText text="IIT ROPAR INTERN // LNMIIT ECE '28 // STM32 DRIVERS // SENSOR FUSION" direction={-1} />

      <div className="container" style={{ position: 'relative', zIndex: 1, marginTop: '3.5rem' }}>
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: '3.5rem' }}
        >
          <div className="section-kicker">05 — Experience & Education</div>
          <h2 className="section-title">
            Research, Leadership & <em>Academics.</em>
          </h2>
        </motion.div>

        <div style={{ position: 'relative', maxWidth: '880px', margin: '0 auto 4.5rem auto' }}>
          {/* Base Track Line */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: '20px',
              width: '2px',
              background: '#152233',
            }}
          />

          {/* Glowing Laser Beam Track Line */}
          <motion.div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: '20px',
              width: '2px',
              background: 'linear-gradient(to bottom, #10b981 0%, #06b6d4 50%, #3b82f6 100%)',
              scaleY: laserScaleY,
              transformOrigin: 'top',
              boxShadow: '0 0 12px rgba(16, 185, 129, 0.8)',
            }}
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
            {timelineEvents.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                style={{
                  position: 'relative',
                  paddingLeft: '52px',
                }}
              >
                {/* Node Dot */}
                <div
                  style={{
                    position: 'absolute',
                    left: '11px',
                    top: '24px',
                    width: '20px',
                    height: '20px',
                    borderRadius: '50%',
                    background: '#070c14',
                    border: `3px solid ${item.accent}`,
                    boxShadow: `0 0 15px ${item.accent}80`,
                    zIndex: 2,
                  }}
                />

                <div
                  className="card-solid"
                  style={{
                    padding: '2rem',
                    borderRadius: 'var(--radius-lg)',
                    borderTop: `3px solid ${item.accent}`,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.6rem' }}>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        color: item.accent,
                        padding: '0.2rem 0.6rem',
                        borderRadius: 'var(--radius-sm)',
                        background: `${item.accent}15`,
                        border: `1px solid ${item.accent}35`,
                      }}
                    >
                      {item.period} · {item.year}
                    </span>

                    <span style={{ fontSize: '0.78rem', fontFamily: 'var(--font-mono)', color: 'var(--text-dim)' }}>
                      {item.badge}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.35rem' }}>
                    {item.title}
                  </h3>

                  <p style={{ fontSize: '0.9rem', color: item.accent, fontFamily: 'var(--font-mono)', fontWeight: 600, marginBottom: '0.9rem' }}>
                    {item.role}
                  </p>

                  <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: '1.25rem' }}>
                    {item.description}
                  </p>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
                    <div className="tag-list">
                      {item.tags.map((tag) => (
                        <span key={tag} className="tag-item">
                          {tag}
                        </span>
                      ))}
                    </div>

                    {item.hasCaseStudy && item.projectId && (
                      <button
                        onClick={() => handleOpenCaseStudy(item.projectId)}
                        className="btn-outline"
                        style={{
                          padding: '0.45rem 0.95rem',
                          fontSize: '0.82rem',
                          borderColor: item.accent,
                          color: '#ffffff',
                        }}
                      >
                        <Eye size={14} color={item.accent} />
                        <span>View Project Case Study</span>
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certifications & Workshops */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ maxWidth: '880px', margin: '0 auto' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', marginBottom: '1.15rem' }}>
            <Award size={18} color="var(--accent-pcb)" />
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#ffffff' }}>
              Workshops, Certifications & Exploratory Study
            </h3>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.1rem' }}>
            {certificationsAndWorkshops.map((cert) => (
              <div
                key={cert.title}
                className="lab-panel"
                style={{
                  padding: '1.25rem 1.35rem',
                  borderRadius: 'var(--radius-md)',
                  borderTop: '2px solid rgba(6, 182, 212, 0.35)',
                }}
              >
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', fontWeight: 700, color: 'var(--accent-cyan)', display: 'block', marginBottom: '0.35rem' }}>
                  {cert.tag}
                </span>
                <h4 style={{ fontSize: '0.96rem', fontWeight: 700, color: '#ffffff', marginBottom: '0.35rem', lineHeight: 1.35 }}>
                  {cert.title}
                </h4>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>
                  {cert.detail}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Case Study Modal */}
      {selectedProject && <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />}
    </section>
  );
}
