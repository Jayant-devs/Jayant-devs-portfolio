import React from 'react';
import { motion } from 'framer-motion';
import { Github, ArrowUpRight, Layers, Sparkles } from 'lucide-react';
import { additionalProjects, experimentalConcepts } from '../data/projects';

export default function AdditionalProjects() {
  return (
    <section id="additional-projects" style={{ padding: '5.5rem 0', position: 'relative', background: '#05090f' }}>
      <div className="container">
        {/* Additional Engineering Projects */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: '2.5rem' }}
        >
          <div className="section-kicker" style={{ color: 'var(--accent-cyan)' }}>
            04 — Additional Engineering Projects
          </div>
          <h2 className="section-title">
            Academic Builds, Wireless & <em>Workshop Hardware.</em>
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1rem', maxWidth: '700px', marginTop: '0.75rem' }}>
            Supporting hardware, control, and wireless explorations across coursework, workshops, and microcontroller fundamentals.
          </p>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.35rem',
            marginBottom: '4.5rem',
          }}
        >
          {additionalProjects.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="card-solid"
              style={{
                padding: '1.65rem',
                borderRadius: 'var(--radius-md)',
                borderTop: `3px solid ${item.accent}`,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '1rem',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.65rem', gap: '0.5rem' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', fontWeight: 700, color: item.accent }}>
                    {item.category}
                  </span>
                  <Layers size={14} color={item.accent} />
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.55rem' }}>
                  {item.title}
                </h3>

                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '1rem' }}>
                  {item.description}
                </p>

                <div className="tag-list">
                  {item.tags.map((t) => (
                    <span key={t} className="tag-item">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {item.github && (
                <div style={{ paddingTop: '0.75rem', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                  <a
                    href={item.github}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      color: item.accent,
                    }}
                  >
                    <Github size={14} />
                    <span>View Repository</span>
                    <ArrowUpRight size={12} />
                  </a>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Experiments & Future Concepts */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.6rem' }}>
            <Sparkles size={17} color="#a855f7" />
            <h3 style={{ fontSize: '1.45rem', fontWeight: 800, color: '#ffffff' }}>
              Experiments & Future Concepts
            </h3>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem', maxWidth: '680px', marginBottom: '1.75rem' }}>
            Secondary software tooling and early-stage intelligent hardware concepts explored outside core embedded firmware work.
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '1.35rem',
            }}
          >
            {experimentalConcepts.map((concept) => (
              <div
                key={concept.id}
                className="lab-panel"
                style={{
                  padding: '1.65rem',
                  borderRadius: 'var(--radius-md)',
                  borderLeft: `3px solid ${concept.accent}`,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.6rem' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: concept.accent, fontWeight: 700 }}>
                    {concept.category}
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.68rem',
                      padding: '0.18rem 0.5rem',
                      borderRadius: 'var(--radius-sm)',
                      background: `${concept.accent}18`,
                      color: concept.accent,
                      border: `1px solid ${concept.accent}40`,
                    }}
                  >
                    {concept.status}
                  </span>
                </div>

                <h4 style={{ fontSize: '1.12rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.5rem' }}>
                  {concept.title}
                </h4>

                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '1rem' }}>
                  {concept.description}
                </p>

                <div className="tag-list">
                  {concept.tags.map((t) => (
                    <span key={t} className="tag-item">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
