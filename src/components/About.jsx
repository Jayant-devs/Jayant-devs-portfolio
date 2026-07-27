import React from 'react';
import { motion } from 'framer-motion';
import { Award, Cpu } from 'lucide-react';
import profileImg from '../assets/profile.jpg';
import ScrollReveal3D from './ScrollReveal3D';

export default function About() {
  return (
    <section id="about" style={{ padding: '6.5rem 0', position: 'relative' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '3.5rem', alignItems: 'center' }}>
          {/* Framed Studio Headshot Portrait */}
          <ScrollReveal3D depth={30}>
            <div style={{ position: 'relative', maxWidth: '420px', margin: '0 auto' }}>
              <motion.div
                whileHover={{ scale: 1.02 }}
                style={{
                  borderRadius: 'var(--radius-lg)',
                  overflow: 'hidden',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  background: '#111827',
                  position: 'relative',
                  boxShadow: '0 20px 40px -15px rgba(0, 0, 0, 0.6)',
                }}
              >
                <img
                  src={profileImg}
                  alt="Aaron Jain Portrait"
                  style={{
                    width: '100%',
                    height: '460px',
                    objectFit: 'cover',
                    objectPosition: 'top center',
                    display: 'block',
                    filter: 'contrast(1.05) brightness(1.02)',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to top, rgba(11, 15, 25, 0.95) 0%, transparent 60%)',
                  }}
                />

                <div
                  style={{
                    position: 'absolute',
                    bottom: '1.5rem',
                    left: '1.5rem',
                    right: '1.5rem',
                  }}
                >
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#ffffff' }}>Aaron Jain</h3>
                  <span style={{ fontSize: '0.82rem', color: 'var(--accent-blue)', fontFamily: 'var(--font-mono)' }}>
                    AI & ML Engineer
                  </span>
                </div>
              </motion.div>
            </div>
          </ScrollReveal3D>

          {/* About Bio Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="section-kicker">01 — Background & Engineering Focus</div>
            <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>
              Building local AI agent environments & audio recommender models.
            </h2>

            <p style={{ color: 'var(--text-muted)', fontSize: '1.02rem', lineHeight: 1.7, marginBottom: '1.25rem' }}>
              I am a B.Tech Computer Science student at <strong>The LNM Institute of Information Technology (LNMIIT)</strong> with a CGPA of 6.81, focusing on AI systems, machine learning engineering, and local LLM tool calling workflows.
            </p>

            <p style={{ color: 'var(--text-muted)', fontSize: '1.02rem', lineHeight: 1.7, marginBottom: '2rem' }}>
              From developing <strong>OpenCode Agent Environment</strong> with local tool execution via Ollama to engineering <strong>Frenzi</strong>—a vector similarity audio recommender operating over 85,000+ tracks—I focus on high-performance software systems.
            </p>

            {/* Quick Metrics */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.25rem' }}>
              <div style={{ padding: '1.25rem', borderRadius: 'var(--radius-md)', background: '#111827', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-blue)', marginBottom: '0.4rem' }}>
                  <Award size={18} />
                  <span style={{ fontSize: '0.8rem', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>LNMIIT B.TECH</span>
                </div>
                <span style={{ fontSize: '1.5rem', fontWeight: 800, color: '#ffffff' }}>6.81 CGPA</span>
              </div>

              <div style={{ padding: '1.25rem', borderRadius: 'var(--radius-md)', background: '#111827', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#10b981', marginBottom: '0.4rem' }}>
                  <Cpu size={18} />
                  <span style={{ fontSize: '0.8rem', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>GOOGLE CHALLENGE</span>
                </div>
                <span style={{ fontSize: '1.5rem', fontWeight: 800, color: '#ffffff' }}>2026 Developer</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
