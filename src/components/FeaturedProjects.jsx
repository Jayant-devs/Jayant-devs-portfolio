import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, Github, ArrowUpRight, ArrowRight, Image as ImageIcon, Video } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { projectsData } from '../data/projects';
import ProjectModal from './ProjectModal';

const featuredProjects = projectsData.filter((p) => p.featured);

export default function FeaturedProjects() {
  const [activeModalProject, setActiveModalProject] = useState(null);
  const navigate = useNavigate();

  return (
    <section id="featured" style={{ padding: '5rem 0', position: 'relative' }}>
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: '2.5rem', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}
        >
          <div>
            <div className="section-kicker">03 — Flagship Case Studies</div>
            <h2 className="section-title">
              Engineering <em>Case Studies.</em>
            </h2>
          </div>
          <button
            onClick={() => navigate('/projects')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '0.88rem',
              fontFamily: 'var(--font-mono)',
              fontWeight: 700,
              color: 'var(--accent-pcb)',
              cursor: 'pointer',
              padding: '0.5rem 0',
              flexShrink: 0,
            }}
          >
            <span>View all projects</span>
            <ArrowRight size={15} />
          </button>
        </motion.div>

        {/* 3 Featured Cards */}
        <div
          className="projects-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '1.75rem',
          }}
        >
          {featuredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="card-solid"
              style={{
                borderRadius: 'var(--radius-lg)',
                padding: '2rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                borderTop: `3px solid ${project.accent}`,
              }}
            >
              <div>
                {/* Top row */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', fontWeight: 700, color: project.accent }}>
                    CASE STUDY // {project.number}
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.66rem',
                      fontWeight: 700,
                      padding: '0.16rem 0.48rem',
                      borderRadius: 'var(--radius-sm)',
                      background: 'rgba(245,158,11,0.12)',
                      color: '#fbbf24',
                      border: '1px solid rgba(245,158,11,0.3)',
                    }}
                  >
                    ★ FEATURED
                  </span>
                </div>

                {/* Hardware Preview Photo if available */}
                {project.coverImage && (
                  <div
                    onClick={() => setActiveModalProject(project)}
                    style={{
                      position: 'relative',
                      borderRadius: 'var(--radius-md)',
                      overflow: 'hidden',
                      marginBottom: '1.15rem',
                      border: `1px solid ${project.accent}35`,
                      cursor: 'pointer',
                    }}
                  >
                    <img
                      src={project.coverImage}
                      alt={project.title}
                      style={{ width: '100%', height: '165px', objectFit: 'cover', display: 'block' }}
                    />
                    <div
                      style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'linear-gradient(180deg, rgba(6,9,14,0) 45%, rgba(6,9,14,0.88) 100%)',
                        display: 'flex',
                        alignItems: 'flex-end',
                        justifyContent: 'space-between',
                        padding: '0.55rem 0.75rem',
                        gap: '0.4rem',
                      }}
                    >
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: '#e2e8f0', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                        <ImageIcon size={12} color={project.accent} />
                        {project.gallery?.length || 1} PHOTOS
                        {project.demoVideo && (
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', color: project.accent, fontWeight: 700, marginLeft: '0.35rem' }}>
                            · <Video size={11} /> DEMO VIDEO
                          </span>
                        )}
                      </span>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: project.accent, fontWeight: 700 }}>
                        {project.status}
                      </span>
                    </div>
                  </div>
                )}

                <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#ffffff', lineHeight: 1.25, marginBottom: '0.65rem' }}>
                  {project.title}
                </h3>

                {project.institution && (
                  <p style={{ fontSize: '0.78rem', fontFamily: 'var(--font-mono)', color: project.accent, marginBottom: '0.75rem' }}>
                    {project.institution}
                  </p>
                )}

                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.65, marginBottom: '1.25rem' }}>
                  {project.summary}
                </p>

                {/* Key metric */}
                {project.featuredMetric ? (
                  <div
                    style={{
                      padding: '0.75rem 1rem',
                      borderRadius: 'var(--radius-sm)',
                      background: '#070d17',
                      border: `1px solid ${project.accent}35`,
                      marginBottom: '1.25rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: '0.4rem',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.95rem', fontWeight: 800, color: '#94a3b8', textDecoration: 'line-through' }}>
                        {project.featuredMetric.before}
                      </span>
                      <span style={{ color: 'var(--text-dim)' }}>→</span>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1.05rem', fontWeight: 800, color: project.accent }}>
                        {project.featuredMetric.after}
                      </span>
                    </div>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        padding: '0.18rem 0.55rem',
                        borderRadius: 'var(--radius-sm)',
                        background: `${project.accent}20`,
                        color: project.accent,
                        border: `1px solid ${project.accent}40`,
                      }}
                    >
                      {project.featuredMetric.speedup} faster
                    </span>
                  </div>
                ) : project.measurements?.[0] ? (
                  <div
                    style={{
                      padding: '0.65rem 1rem',
                      borderRadius: 'var(--radius-sm)',
                      background: '#070d17',
                      border: `1px solid ${project.accent}35`,
                      marginBottom: '1.25rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.5rem',
                      flexWrap: 'wrap',
                    }}
                  >
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>
                      {project.measurements[0].label}:
                    </span>
                    <span style={{ fontSize: '0.88rem', fontFamily: 'var(--font-mono)', fontWeight: 800, color: project.accent }}>
                      {project.measurements[0].value}
                    </span>
                  </div>
                ) : null}

                {/* Tech tags */}
                <div className="tag-list" style={{ marginBottom: '1.5rem' }}>
                  {project.technologies.slice(0, 4).map((t) => (
                    <span key={t} className="tag-item">
                      {t}
                    </span>
                  ))}
                  {project.technologies.length > 4 && (
                    <span className="tag-item" style={{ opacity: 0.6 }}>
                      +{project.technologies.length - 4}
                    </span>
                  )}
                </div>
              </div>

              {/* Footer actions */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingTop: '1.1rem',
                  borderTop: '1px solid rgba(255,255,255,0.08)',
                  gap: '0.65rem',
                }}
              >
                <button
                  onClick={() => setActiveModalProject(project)}
                  className="btn-primary"
                  style={{ fontSize: '0.84rem', padding: '0.6rem 1.15rem', background: `linear-gradient(135deg, ${project.accent} 0%, #0284c7 100%)` }}
                >
                  <Eye size={14} />
                  <span>Case Study</span>
                </button>

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-outline"
                    style={{ padding: '0.6rem 0.9rem', fontSize: '0.8rem' }}
                    aria-label={`${project.title} on GitHub`}
                  >
                    <Github size={14} />
                    <ArrowUpRight size={12} style={{ opacity: 0.7 }} />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.25 }}
          style={{ marginTop: '2.5rem', display: 'flex', justifyContent: 'center' }}
        >
          <button
            onClick={() => navigate('/projects')}
            className="btn-outline"
            style={{ padding: '0.75rem 2rem', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.55rem' }}
          >
            <span>View All Engineering Projects</span>
            <ArrowRight size={16} />
          </button>
        </motion.div>
      </div>

      {activeModalProject && <ProjectModal project={activeModalProject} onClose={() => setActiveModalProject(null)} />}
    </section>
  );
}
