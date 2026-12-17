import React from 'react';
import { motion } from 'framer-motion';

const benchItems = [
  { label: 'STM32F446RE Drivers', detail: 'SPI-DMA · RTC · TIM2', status: 'IMPLEMENTED', color: '#10b981' },
  { label: 'ESP32 + MPU-6050 Nav', detail: 'FreeRTOS · ZUPT · 52B SPP', status: 'VALIDATING', color: '#3b82f6' },
  { label: 'Mixed-Signal Hardware', detail: 'Altium 2-Layer · MOSFETs', status: 'VALIDATED', color: '#06b6d4' },
  { label: 'FreeRTOS & Linux', detail: 'Tasks · Queues · Bring-Up', status: 'EXPLORING', color: '#a855f7' },
];

const exploring = [
  'FreeRTOS & real-time firmware architecture',
  'Embedded Linux & ARM Cortex-M architecture in depth',
  'Sensor fusion, inertial navigation & IMU motion estimation',
  'Advanced non-blocking embedded driver architecture',
  'Firmware testing, stack profiling & latency optimization',
  'Edge AI, TinyML & intelligent embedded robotics',
];

export default function LabBench() {
  return (
    <section
      id="lab"
      style={{
        padding: '5rem 0',
        position: 'relative',
        borderTop: '1px solid rgba(16, 185, 129, 0.12)',
      }}
    >
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem',
            alignItems: 'start',
          }}
        >
          {/* ── Left: Categorical Terminal Bench Readout (No % bars) ── */}
          <div className="code-window">
            <div className="code-header">
              <div className="code-dots">
                <div className="code-dot dot-red" />
                <div className="code-dot dot-yellow" />
                <div className="code-dot dot-green" />
              </div>
              <span style={{ fontSize: '0.76rem', marginLeft: '0.5rem' }}>lab_bench.status</span>
              <span style={{ fontSize: '0.7rem', color: 'var(--accent-pcb)', marginLeft: 'auto' }}>[ACTIVE]</span>
            </div>

            <div className="code-body" style={{ padding: '1.25rem 1.5rem' }}>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  color: 'var(--text-dim)',
                  marginBottom: '1rem',
                  letterSpacing: '0.05em',
                }}
              >
                CURRENTLY ON THE BENCH (BY PRACTICAL STATUS)
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                {benchItems.map((item) => (
                  <div
                    key={item.label}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.75rem',
                      padding: '0.55rem 0.75rem',
                      borderRadius: 'var(--radius-sm)',
                      background: '#09111d',
                      borderLeft: `3px solid ${item.color}`,
                    }}
                  >
                    <div>
                      <div
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.82rem',
                          fontWeight: 700,
                          color: '#ffffff',
                        }}
                      >
                        {item.label}
                      </div>
                      <div
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.72rem',
                          color: 'var(--text-dim)',
                        }}
                      >
                        {item.detail}
                      </div>
                    </div>

                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.68rem',
                        fontWeight: 700,
                        color: item.color,
                        padding: '0.18rem 0.5rem',
                        borderRadius: 'var(--radius-sm)',
                        background: `${item.color}18`,
                        border: `1px solid ${item.color}40`,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>

              <div
                style={{
                  marginTop: '1.25rem',
                  paddingTop: '1rem',
                  borderTop: '1px solid rgba(255,255,255,0.06)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  color: '#6ee7b7',
                }}
              >
                $ focus: firmware • hardware-software integration • validation
              </div>
            </div>
          </div>

          {/* ── Right: Exploring list ── */}
          <div>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                fontWeight: 700,
                color: 'var(--text-dim)',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                marginBottom: '1.1rem',
              }}
            >
              ACTIVE LEARNING DIRECTIONS
            </div>
            <p
              style={{
                fontSize: '0.92rem',
                color: 'var(--text-muted)',
                lineHeight: 1.65,
                marginBottom: '1.25rem',
                maxWidth: '450px',
              }}
            >
              Instead of guessing proficiency percentages, I separate verified firmware/hardware experience from active learning areas I am developing through experiments.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              {exploring.map((item) => (
                <div
                  key={item}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    fontSize: '0.9rem',
                    color: '#cbd5e1',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.72rem',
                      color: 'var(--accent-pcb)',
                      flexShrink: 0,
                    }}
                  >
                    →
                  </span>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
