import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, Code } from 'lucide-react';

const featuredRepos = [
  {
    name: 'STM32-ST7789-Driver',
    description:
      'High-performance bare-metal / HAL SPI2 DMA display driver for 240×320 ST7789 TFT display on STM32F446RE, cutting full-screen fill from ~340 ms to ~56 ms.',
    language: 'C / Embedded C',
    langColor: '#06b6d4',
    url: 'https://github.com/Jayant-devs/STM32-ST7789-Driver',
    tags: ['STM32', 'ST7789', 'DMA', 'SPI2', 'ARM Cortex-M4'],
    metric: '~340 ms → ~56 ms (~6.1× Speedup)',
  },
  {
    name: 'imu-indoor-navigation',
    description:
      'Dual-core ESP32 FreeRTOS inertial navigation node (MPU-6050, Madgwick AHRS, hysteresis ZUPT, 25 FPS ST7789 SPI3 DMA HUD) + HC-05 → STM32F446RE 52B v2 analyzer.',
    language: 'C / C++ (ESP32 & STM32)',
    langColor: '#3b82f6',
    url: 'https://github.com/Jayant-devs/imu-indoor-navigation',
    tags: ['ESP32', 'FreeRTOS', 'MPU-6050', 'ZUPT', 'STM32 UART4'],
    metric: '200 Hz AHRS · 3,936 Pkts / 0 CRC Err',
  },
  {
    name: 'multi-purpose-digital-clock-stm32',
    description:
      'Internal RTC multi-mode digital clock, millisecond stopwatch, 4-bit HD44780 LCD driver, and state-machine button debouncing on STM32F446RE.',
    language: 'C / STM32 HAL',
    langColor: '#10b981',
    url: 'https://github.com/Jayant-devs/multi-purpose-digital-clock-stm32',
    tags: ['STM32', 'RTC', 'HD44780', 'FSM', '32.768 kHz LSE'],
    metric: '3 FSM Modes + LSE Quartz Timebase',
  },
  {
    name: 'stm_learning_notes',
    description:
      'First-principles STM32 HAL from-scratch learning repository covering manual firmware structure, HAL/MSP init, SysTick, GPIO alternate functions, UART, and RCC clocks.',
    language: 'C / Documentation',
    langColor: '#14b8a6',
    url: 'https://github.com/Jayant-devs/stm_learning_notes',
    tags: ['STM32 HAL', 'MSP Init', 'SysTick', 'RCC Clocks', 'UART'],
    metric: 'Manual Bring-Up Without CubeMX Boilerplate',
  },
];

export default function GitHubSection() {
  return (
    <section id="github" style={{ padding: '6.5rem 0', position: 'relative', background: '#060a12' }}>
      <div className="container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: '3.5rem' }}
        >
          <div className="section-kicker">07 — Open Source &amp; Firmware Repositories</div>
          <h2 className="section-title">
            GitHub &amp; <em>Firmware Source.</em>
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', maxWidth: '700px', marginTop: '0.8rem' }}>
            Public STM32 peripheral drivers, dual-MCU sensor fusion firmware, LoRa networking experiments, and first-principles HAL reference notes.
          </p>
        </motion.div>

        {/* Featured Repositories Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '1.75rem',
            marginBottom: '3rem',
          }}
        >
          {featuredRepos.map((repo, idx) => (
            <motion.div
              key={repo.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="card-solid"
              style={{
                padding: '2rem',
                borderRadius: 'var(--radius-lg)',
                borderTop: `3px solid ${repo.langColor}`,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', gap: '0.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Code size={17} color={repo.langColor} />
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-dim)' }}>
                      PUBLIC REPO
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: repo.langColor }} />
                    <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                      {repo.language}
                    </span>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.65rem', wordBreak: 'break-word' }}>
                  {repo.name}
                </h3>

                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.65, marginBottom: '1.25rem' }}>
                  {repo.description}
                </p>

                {/* Metric Banner */}
                <div
                  style={{
                    padding: '0.6rem 0.9rem',
                    borderRadius: 'var(--radius-sm)',
                    background: '#08101a',
                    border: `1px solid ${repo.langColor}45`,
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.76rem',
                    color: '#e2e8f0',
                    fontWeight: 700,
                    marginBottom: '1.4rem',
                  }}
                >
                  {repo.metric}
                </div>

                <div className="tag-list" style={{ marginBottom: '1.5rem' }}>
                  {repo.tags.map((tag) => (
                    <span key={tag} className="tag-item">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href={repo.url}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
                style={{ fontSize: '0.86rem', padding: '0.62rem 1.2rem' }}
              >
                <Github size={15} />
                <span>Explore Repository</span>
                <ExternalLink size={13} />
              </a>
            </motion.div>
          ))}
        </div>

        {/* Global GitHub Callout Banner */}
        <div
          className="lab-panel"
          style={{
            padding: '2rem 2.5rem',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid rgba(16, 185, 129, 0.25)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1.5rem',
          }}
        >
          <div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.35rem' }}>
              Explore All Repositories on GitHub
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              Includes STM32 drivers, IMU indoor navigation firmware, LoRa-network, and STM32 HAL from-scratch notes.
            </p>
          </div>

          <a
            href="https://github.com/Jayant-devs"
            target="_blank"
            rel="noreferrer"
            className="btn-outline"
            style={{ padding: '0.75rem 1.6rem', fontSize: '0.92rem' }}
          >
            <Github size={18} />
            <span>github.com/Jayant-devs</span>
            <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
