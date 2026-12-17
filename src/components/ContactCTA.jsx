import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin } from 'lucide-react';

/**
 * ContactCTA — compact contact strip used at the bottom of Home and Projects pages.
 */
export default function ContactCTA() {
  const email = 'jayantchopra.dev@gmail.com';

  return (
    <section id="contact" style={{ padding: '5rem 0 3rem', position: 'relative' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="card-solid"
          style={{
            borderRadius: 'var(--radius-lg)',
            padding: 'clamp(2rem, 5vw, 3rem)',
            borderTop: '3px solid var(--accent-pcb)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '2rem',
          }}
        >
          <div>
            <h2
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(1.6rem, 4vw, 2.4rem)',
                fontWeight: 800,
                letterSpacing: '-0.02em',
                color: '#ffffff',
                marginBottom: '0.6rem',
                lineHeight: 1.2,
              }}
            >
              Open to Summer 2027 internships &amp; embedded engineering work.
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: 1.65, maxWidth: '540px' }}>
              Focused on embedded firmware, STM32/ESP32 driver development, sensor fusion, IoT, and hardware–software integration. Mumbai / Jaipur, India.
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            <a
              href={`mailto:${email}`}
              className="btn-primary"
              style={{ fontSize: '0.92rem', padding: '0.75rem 1.5rem' }}
            >
              <Mail size={16} />
              <span>Email Me</span>
            </a>

            <a
              href="https://github.com/Jayant-devs"
              target="_blank"
              rel="noreferrer"
              className="btn-outline"
              style={{ fontSize: '0.88rem', padding: '0.72rem 1.15rem' }}
            >
              <Github size={15} />
              <span>GitHub</span>
            </a>

            <a
              href="https://www.linkedin.com/in/jayantchopra/"
              target="_blank"
              rel="noreferrer"
              className="btn-outline"
              style={{ fontSize: '0.88rem', padding: '0.72rem 1.15rem', borderColor: 'rgba(6,182,212,0.35)' }}
            >
              <Linkedin size={15} color="#06b6d4" />
              <span>LinkedIn</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
