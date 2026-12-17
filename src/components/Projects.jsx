import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, ArrowUpRight, Eye, Image as ImageIcon, Video } from 'lucide-react';
import { projectsData } from '../data/projects';
import ProjectModal from './ProjectModal';

const categories = ['All', 'Embedded Firmware', 'Embedded Systems & Robotics', 'Electronics Research', 'Fundamentals'];

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeModalProject, setActiveModalProject] = useState(null);

  const filteredProjects =
    selectedCategory === 'All'
      ? projectsData
      : projectsData.filter((p) => p.categoryTag === selectedCategory);

  return (
    <section id="projects" style={{ padding: '6.5rem 0', position: 'relative' }}>
      <div className="container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: '3rem' }}
        >
          <div className="section-kicker">03 — Flagship Engineering Case Studies</div>
          <h2 className="section-title">
            Firmware, Hardware &amp; <em>Embedded Systems.</em>
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', maxWidth: '720px', marginTop: '0.8rem' }}>
            Structured engineering case studies covering problem definition, architecture, individual contributions, debugging process, experimental measurements, and limitations.
          </p>
        </motion.div>

        {/* Category Filters */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.6rem',
            marginBottom: '3rem',
          }}
        >
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                style={{
                  padding: '0.5rem 1.15rem',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.86rem',
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 600,
                  background: isActive ? 'rgba(16, 185, 129, 0.18)' : '#0a101b',
                  color: isActive ? '#6ee7b7' : 'var(--text-muted)',
                  border: `1px solid ${isActive ? 'var(--accent-pcb)' : 'rgba(255, 255, 255, 0.08)'}`,
                  boxShadow: isActive ? '0 0 15px rgba(16, 185, 129, 0.25)' : 'none',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div
          className="projects-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
            gap: '2rem',
          }}
        >
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.07 }}
              className="card-solid"
              style={{
                borderRadius: 'var(--radius-lg)',
                padding: '2.2rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                borderTop: `3px solid ${project.accent || 'var(--accent-pcb)'}`,
              }}
            >
              <div>
                {/* Card Top Metadata */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.2rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      color: project.accent || 'var(--accent-pcb)',
                    }}
                  >
                    CASE STUDY // {project.number}
                  </span>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
                    {project.featured && (
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.68rem',
                          fontWeight: 700,
                          padding: '0.18rem 0.5rem',
                          borderRadius: 'var(--radius-sm)',
                          background: 'rgba(245,158,11,0.12)',
                          color: '#fbbf24',
                          border: '1px solid rgba(245,158,11,0.3)',
                          letterSpacing: '0.04em',
                        }}
                      >
                        ★ FEATURED
                      </span>
                    )}
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.72rem',
                        padding: '0.25rem 0.65rem',
                        borderRadius: 'var(--radius-sm)',
                        background: '#09121e',
                        border: '1px solid rgba(255, 255, 255, 0.08)',
                        color: 'var(--text-dim)',
                      }}
                    >
                      {project.categoryTag}
                    </span>
                  </div>
                </div>

                {/* Hardware Preview Photo if available */}
                {project.coverImage && (
                  <div
                    onClick={() => setActiveModalProject(project)}
                    style={{
                      position: 'relative',
                      borderRadius: 'var(--radius-md)',
                      overflow: 'hidden',
                      marginBottom: '1.25rem',
                      border: `1px solid ${project.accent}35`,
                      cursor: 'pointer',
                    }}
                  >
                    <img
                      src={project.coverImage}
                      alt={project.title}
                      style={{ width: '100%', height: '185px', objectFit: 'cover', display: 'block' }}
                    />
                    <div
                      style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'linear-gradient(180deg, rgba(6,9,14,0) 45%, rgba(6,9,14,0.88) 100%)',
                        display: 'flex',
                        alignItems: 'flex-end',
                        justifyContent: 'space-between',
                        padding: '0.6rem 0.85rem',
                        gap: '0.45rem',
                      }}
                    >
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: '#e2e8f0', display: 'flex', alignItems: 'center', gap: '0.38rem' }}>
                        <ImageIcon size={13} color={project.accent} />
                        {project.gallery?.length || 1} PHOTOS
                        {project.demoVideo && (
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.28rem', color: project.accent, fontWeight: 700, marginLeft: '0.35rem' }}>
                            · <Video size={12} /> DEMO VIDEO
                          </span>
                        )}
                      </span>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: project.accent, fontWeight: 700 }}>
                        {project.status}
                      </span>
                    </div>
                  </div>
                )}

                {/* Project Title */}
                <h3
                  style={{
                    fontSize: '1.45rem',
                    fontWeight: 800,
                    color: '#ffffff',
                    lineHeight: 1.25,
                    marginBottom: '0.75rem',
                  }}
                >
                  {project.title}
                </h3>

                {project.institution && (
                  <p style={{ fontSize: '0.82rem', fontFamily: 'var(--font-mono)', color: project.accent, marginBottom: '0.85rem' }}>
                    {project.institution}
                  </p>
                )}

                <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem', lineHeight: 1.65, marginBottom: '1.5rem' }}>
                  {project.summary}
                </p>

                {/* Key Measurement Metric Highlight */}
                {project.featuredMetric ? (
                  <div
                    style={{
                      padding: '0.85rem 1rem',
                      borderRadius: 'var(--radius-sm)',
                      background: '#070d17',
                      border: `1px solid ${project.accent}35`,
                      marginBottom: '1.5rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.5rem',
                      flexWrap: 'wrap',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1rem', fontWeight: 800, color: '#94a3b8', textDecoration: 'line-through' }}>
                        {project.featuredMetric.before}
                      </span>
                      <span style={{ color: 'var(--text-dim)', fontSize: '0.9rem' }}>→</span>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1.1rem', fontWeight: 800, color: project.accent }}>
                        {project.featuredMetric.after}
                      </span>
                    </div>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.82rem',
                        fontWeight: 700,
                        padding: '0.22rem 0.6rem',
                        borderRadius: 'var(--radius-sm)',
                        background: `${project.accent}20`,
                        color: project.accent,
                        border: `1px solid ${project.accent}40`,
                      }}
                    >
                      {project.featuredMetric.speedup} faster
                    </span>
                  </div>
                ) : project.measurements && project.measurements[0] ? (
                  <div
                    style={{
                      padding: '0.75rem 1rem',
                      borderRadius: 'var(--radius-sm)',
                      background: '#070d17',
                      border: `1px solid ${project.accent}35`,
                      marginBottom: '1.5rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.5rem',
                      flexWrap: 'wrap',
                    }}
                  >
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>
                      {project.measurements[0].label}:
                    </span>
                    <span style={{ fontSize: '0.92rem', fontFamily: 'var(--font-mono)', fontWeight: 800, color: project.accent }}>
                      {project.measurements[0].value}
                    </span>
                  </div>
                ) : null}

                {/* Technologies List */}
                <div className="tag-list" style={{ marginBottom: '2rem' }}>
                  {project.technologies.slice(0, 4).map((tech) => (
                    <span key={tech} className="tag-item">
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 4 && (
                    <span className="tag-item" style={{ opacity: 0.7 }}>
                      +{project.technologies.length - 4} more
                    </span>
                  )}
                </div>
              </div>

              {/* Card Footer Actions */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingTop: '1.25rem',
                  borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                  gap: '0.75rem',
                }}
              >
                <button
                  onClick={() => setActiveModalProject(project)}
                  className="btn-primary"
                  style={{
                    fontSize: '0.86rem',
                    padding: '0.65rem 1.25rem',
                    background: `linear-gradient(135deg, ${project.accent} 0%, #0284c7 100%)`,
                  }}
                >
                  <Eye size={15} />
                  <span>View Case Study</span>
                </button>

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-outline"
                    style={{ padding: '0.65rem 0.95rem', fontSize: '0.82rem' }}
                    aria-label={`View ${project.title} on GitHub`}
                  >
                    <Github size={15} />
                    <ArrowUpRight size={13} style={{ opacity: 0.7 }} />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Deep Case Study Modal */}
      {activeModalProject && <ProjectModal project={activeModalProject} onClose={() => setActiveModalProject(null)} />}
    </section>
  );
}
