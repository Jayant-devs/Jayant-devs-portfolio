import React, { useState } from 'react';
import { motion } from 'framer-motion';

const capabilitiesList = [
  {
    num: '01',
    title: 'Machine Learning & AI Systems',
    description: 'Regression models, similarity ranking, acoustic feature engineering, model evaluation, agentic workflows, tool calling, and local LLM integration.',
    skills: [
      { name: 'Agentic Workflows & Tool Calling', level: 95 },
      { name: 'Cosine Similarity & Feature Eng.', level: 92 },
      { name: 'Regression & Model Evaluation', level: 90 },
      { name: 'Local LLMs (Ollama / Whisper)', level: 94 },
    ],
    tags: ['Agentic Workflows', 'Tool Calling', 'LLM Integration', 'Cosine Similarity', 'Feature Engineering'],
  },
  {
    num: '02',
    title: 'Languages & Core Computer Science',
    description: 'Strong foundation in object-oriented programming, data structures, algorithms, operating systems, and computer architecture.',
    skills: [
      { name: 'Python (ML / Backends)', level: 95 },
      { name: 'C / C++', level: 88 },
      { name: 'Java', level: 85 },
      { name: 'Data Structures & Algorithms', level: 92 },
    ],
    tags: ['C/C++', 'Python', 'Java', 'Data Structures & Algorithms', 'OOP', 'DBMS', 'Operating Systems'],
  },
  {
    num: '03',
    title: 'Libraries, Frameworks & Cloud Tools',
    description: 'Building end-to-end ML services and full-stack web/mobile applications with modern developer frameworks and cloud tooling.',
    skills: [
      { name: 'Scikit-learn, Pandas & NumPy', level: 94 },
      { name: 'FastAPI & Node.js REST', level: 92 },
      { name: 'Firebase & Firestore DB', level: 90 },
      { name: 'Git, Linux & Docker', level: 90 },
    ],
    tags: ['Scikit-learn', 'Pandas', 'NumPy', 'FastAPI', 'Firebase', 'Git', 'Linux', 'Docker', 'Ollama', 'VS Code'],
  },
];

export default function Capabilities() {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  return (
    <section id="capabilities" style={{ padding: '5.5rem 0', position: 'relative' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: '3rem' }}
        >
          <div className="section-kicker">03 — Technical Resume Skills</div>
          <h2 className="section-title">
            Core skills & <em>learnings.</em>
          </h2>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {capabilitiesList.map((item, idx) => {
            const isHovered = hoveredIdx === idx;
            return (
              <motion.div
                key={item.num}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                whileHover={{ y: -6 }}
                className="card-solid"
                style={{
                  borderRadius: 'var(--radius-lg)',
                  padding: '1.85rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  borderColor: isHovered ? 'var(--accent-blue)' : 'rgba(255, 255, 255, 0.08)',
                  boxShadow: isHovered ? '0 16px 40px -12px rgba(59, 130, 246, 0.2)' : '0 10px 30px -10px rgba(0, 0, 0, 0.6)',
                  transition: 'all 0.25s ease',
                }}
              >
                <div>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '1.1rem',
                      fontWeight: 700,
                      color: isHovered ? '#ffffff' : 'var(--accent-blue)',
                      display: 'block',
                      marginBottom: '0.75rem',
                      transition: 'color 0.25s ease',
                    }}
                  >
                    {item.num}
                  </span>

                  <h3
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '1.25rem',
                      fontWeight: 700,
                      color: '#ffffff',
                      marginBottom: '0.5rem',
                    }}
                  >
                    {item.title}
                  </h3>

                  <p
                    style={{
                      color: 'var(--text-muted)',
                      fontSize: '0.9rem',
                      lineHeight: 1.6,
                      marginBottom: '1.5rem',
                    }}
                  >
                    {item.description}
                  </p>

                  {/* Skill Progress Bars */}
                  <div style={{ marginBottom: '1.5rem' }}>
                    {item.skills.map((s) => (
                      <div key={s.name} style={{ marginBottom: '0.75rem' }}>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            fontSize: '0.78rem',
                            fontFamily: 'var(--font-mono)',
                            color: isHovered ? '#ffffff' : 'var(--text-muted)',
                            marginBottom: '0.25rem',
                          }}
                        >
                          <span>{s.name}</span>
                          <span>{s.level}%</span>
                        </div>
                        <div
                          style={{
                            width: '100%',
                            height: '5px',
                            background: '#070a12',
                            borderRadius: '3px',
                            overflow: 'hidden',
                            border: '1px solid rgba(255, 255, 255, 0.08)',
                          }}
                        >
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${s.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: 0.2 }}
                            style={{
                              height: '100%',
                              background: isHovered
                                ? 'linear-gradient(90deg, #3b82f6, #6366f1)'
                                : '#2563eb',
                              borderRadius: '3px',
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="tag-list" style={{ paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
                  {item.tags.map((tag) => (
                    <span key={tag} className="tag-item">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
