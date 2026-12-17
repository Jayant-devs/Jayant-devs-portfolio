import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Compass, Cpu, Wrench } from 'lucide-react';
import { coreCapabilities, complementaryExperience, currentlyExploring } from '../data/skills';

function SkillTierGrid({ categories, hoveredCategory, setHoveredCategory }) {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
        gap: '1.5rem',
      }}
    >
      {categories.map((cat, idx) => {
        const isHovered = hoveredCategory === cat.id;
        return (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: idx * 0.05 }}
            onMouseEnter={() => setHoveredCategory(cat.id)}
            onMouseLeave={() => setHoveredCategory(null)}
            className="card-solid"
            style={{
              padding: '1.75rem',
              borderRadius: 'var(--radius-lg)',
              borderTop: `3px solid ${cat.accent}`,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.65rem' }}>
                <h4 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#ffffff' }}>{cat.title}</h4>
                <div
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: cat.accent,
                    boxShadow: `0 0 10px ${cat.accent}`,
                  }}
                />
              </div>

              <p style={{ color: 'var(--text-muted)', fontSize: '0.86rem', lineHeight: 1.55, marginBottom: '1.25rem' }}>
                {cat.description}
              </p>

              <div className="tag-list">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="tag-item"
                    style={{
                      borderColor: isHovered ? cat.accent : 'rgba(16, 185, 129, 0.25)',
                      color: isHovered ? '#ffffff' : '#a7f3d0',
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

export default function Capabilities() {
  const [hoveredCategory, setHoveredCategory] = useState(null);

  return (
    <section id="skills" style={{ padding: '6.5rem 0', position: 'relative' }}>
      <div className="container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: '3.5rem' }}
        >
          <div className="section-kicker">06 — Capabilities & Technical Stack</div>
          <h2 className="section-title">
            Skills Categorized by <em>Practical Depth.</em>
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', maxWidth: '740px', marginTop: '0.8rem' }}>
            Organized honestly by hands-on proficiency—separating primary firmware capabilities, complementary hardware/lab experience, and active learning directions.
          </p>
        </motion.div>

        {/* Tier A: Core Capabilities */}
        <div style={{ marginBottom: '4rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
            <Cpu size={18} color="var(--accent-pcb)" />
            <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#ffffff' }}>
              A. Core Capabilities — Embedded Firmware & STM32
            </h3>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', marginBottom: '1.5rem' }}>
            Areas backed by repeated driver builds, datasheet configuration, and hardware debugging.
          </p>
          <SkillTierGrid
            categories={coreCapabilities}
            hoveredCategory={hoveredCategory}
            setHoveredCategory={setHoveredCategory}
          />
        </div>

        {/* Tier B: Complementary Technical Experience */}
        <div style={{ marginBottom: '4.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
            <Wrench size={18} color="var(--accent-amber)" />
            <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#ffffff' }}>
              B. Complementary Technical Experience
            </h3>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', marginBottom: '1.5rem' }}>
            Supporting hardware design, lab instrumentation, multi-MCU platforms, and control systems experience.
          </p>
          <SkillTierGrid
            categories={complementaryExperience}
            hoveredCategory={hoveredCategory}
            setHoveredCategory={setHoveredCategory}
          />
        </div>

        {/* Tier C: Currently Learning & Exploring */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
            <Compass size={18} color="var(--accent-cyan)" />
            <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#ffffff' }}>
              C. Currently Learning & Exploring
            </h3>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem', marginBottom: '2rem', maxWidth: '720px' }}>
            Active learning tracks I am deliberately developing through hands-on experiments and deeper systems study.
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '1.25rem',
            }}
          >
            {currentlyExploring.map((item, idx) => (
              <motion.div
                key={item.topic}
                whileHover={{ y: -4 }}
                style={{
                  padding: '1.4rem',
                  borderRadius: 'var(--radius-md)',
                  background: '#09111d',
                  border: '1px solid rgba(6, 182, 212, 0.25)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      color: 'var(--accent-cyan)',
                      display: 'block',
                      marginBottom: '0.4rem',
                    }}
                  >
                    {item.tag}
                  </span>
                  <h4 style={{ fontSize: '1.04rem', fontWeight: 700, color: '#ffffff', marginBottom: '0.4rem' }}>
                    {item.topic}
                  </h4>
                  <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>
                    {item.focus}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
