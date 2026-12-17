import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Zap, Compass, Clock } from 'lucide-react';

const metricsList = [
  {
    title: 'ST7789 SPI-DMA Speedup',
    metric: '~6.1×',
    submetric: '~340 ms → ~56 ms (~83.5% cut)',
    desc: 'Full-screen 240×320 RGB565 frame refresh accelerated using non-blocking SPI2 DMA on STM32F446RE (~22.5 MHz clock).',
    icon: Zap,
    accent: '#06b6d4',
  },
  {
    title: 'IMU Wireless Telemetry & ZUPT',
    metric: '0 CRC Err',
    submetric: '3,936 Pkts · 100% Desk ZUPT',
    desc: '200 Hz ESP32 Madgwick + ZUPT node streaming 52-byte CRC-8 frames over HC-05 to STM32 UART4 ISR with zero UART/CRC faults.',
    icon: Compass,
    accent: '#3b82f6',
  },
  {
    title: 'IIT Ropar PIN Bias Stage',
    metric: '171.6 mA',
    submetric: '20 PIN Diodes · Bias up to 23.7 V*',
    desc: 'Measured active-channel current across 20 PIN diodes via 74HC595 + IRLML6344 switching stage (*23.7 V overall team analog bias result).',
    icon: Activity,
    accent: '#10b981',
  },
  {
    title: 'STM32 RTC & TIM2 Precision',
    metric: '32.768 kHz',
    submetric: 'LSE Quartz + 1 µs TIM2 Timebase',
    desc: 'Low-drift hardware RTC digital clock & stopwatch alongside 180 MHz TIM2 microsecond timer driving modular HC-SR04 sensing.',
    icon: Clock,
    accent: '#f59e0b',
  },
];

export default function EngineeringMetrics() {
  return (
    <section id="metrics" style={{ padding: '6.5rem 0', position: 'relative', background: '#05080e' }}>
      <div className="container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: '3.5rem' }}
        >
          <div className="section-kicker">08 — Hardware Telemetry &amp; Verification</div>
          <h2 className="section-title">
            Measured Data &amp; <em>Benchmarks.</em>
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', maxWidth: '720px', marginTop: '0.8rem' }}>
            Instrumentation figures, display DMA speedups, wireless packet reliability metrics, and electrical measurements captured across hardware builds.
          </p>
        </motion.div>

        {/* Metrics Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.75rem',
          }}
        >
          {metricsList.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="card-solid"
              style={{
                padding: '2rem',
                borderRadius: 'var(--radius-lg)',
                borderTop: `3px solid ${item.accent}`,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                  <div
                    style={{
                      width: '38px',
                      height: '38px',
                      borderRadius: 'var(--radius-sm)',
                      background: `${item.accent}15`,
                      border: `1px solid ${item.accent}40`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <item.icon size={20} color={item.accent} />
                  </div>

                  <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--text-dim)' }}>
                    [MEASURED]
                  </span>
                </div>

                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#ffffff', marginBottom: '0.5rem' }}>
                  {item.title}
                </h3>

                <div
                  style={{
                    fontFamily: 'Space Grotesk, var(--font-mono)',
                    fontSize: '2.25rem',
                    fontWeight: 800,
                    color: item.accent,
                    lineHeight: 1.1,
                    marginBottom: '0.25rem',
                  }}
                >
                  {item.metric}
                </div>

                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.82rem',
                    color: '#e2e8f0',
                    fontWeight: 600,
                    marginBottom: '1rem',
                  }}
                >
                  {item.submetric}
                </div>

                <p style={{ color: 'var(--text-muted)', fontSize: '0.86rem', lineHeight: 1.6 }}>
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
