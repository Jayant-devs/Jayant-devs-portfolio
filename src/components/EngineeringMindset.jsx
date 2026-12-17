import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, BookOpen, Hammer, Activity, Bug, Code, CheckCircle2, ChevronRight, Terminal as TerminalIcon, Sparkles } from 'lucide-react';

const mindsetSteps = [
  {
    step: '01',
    name: 'Define',
    icon: Search,
    color: '#10b981',
    headline: 'Understand what the system is supposed to do.',
    description:
      'Map system inputs, outputs, electrical limits, bandwidth requirements, and timing constraints. Isolate exact requirements before writing a single line of code or breadboarding.',
    actionItem: 'Identify physical interface constraints, voltage tolerances, and protocol specifications.',
    realExample: {
      project: 'RIS Bias Controller — IIT Ropar',
      text: 'Defined constraint: each PIN diode needed independent digital ON/OFF control with 5V forward bias and a 22Ω current-limiting resistor per channel — before selecting any switching topology.',
    },
  },
  {
    step: '02',
    name: 'Investigate',
    icon: BookOpen,
    color: '#06b6d4',
    headline: 'Read datasheets, reference manuals, application notes & papers.',
    description:
      'Deep-dive into silicon reference manuals, register maps, electrical characteristics, and timing diagrams. Uncover manufacturer errata and undocumented behavior before assuming fault.',
    actionItem: 'Study register bitfield sequences, SPI/I²C timing limits, and analog bias requirements.',
    realExample: {
      project: 'STM32 ST7789 Driver',
      text: 'Studied the ST7789 datasheet and STM32F446RE reference manual to understand RGB565 format, DMA stream configuration, and MADCTL register byte-ordering before writing driver code.',
    },
  },
  {
    step: '03',
    name: 'Prototype',
    icon: Hammer,
    color: '#f59e0b',
    headline: 'Build the smallest experiment that can answer the question.',
    description:
      'Avoid building the entire monolithic system at once. Construct an isolated minimal test setup to test a single hypothesis — whether in firmware, on a breadboard, or in simulation.',
    actionItem: 'Test single SPI register read/write or single MOSFET gate switching behavior.',
    realExample: {
      project: 'Digital Clock — STM32F446RE',
      text: 'Isolated the RTC peripheral with a minimal firmware stub to validate LSE crystal startup and time-read behavior before integrating LCD display logic and FSM.',
    },
  },
  {
    step: '04',
    name: 'Measure',
    icon: Activity,
    color: '#3b82f6',
    headline: 'Use serial logs, oscilloscope, logic analyzer or multimeter.',
    description:
      'Replace guesswork with real instrumentation data. Capture voltage drops, rise times, clock jitter, logic protocol decoding, and power draw across active rails.',
    actionItem: 'Verify clock signals with oscilloscope and decode byte packets on a logic analyzer.',
    realExample: {
      project: 'RIS Bias Controller — IIT Ropar',
      text: 'Measured 171.6 mA forward current across PIN diode bias stage using a precision DMM at 5V bias / 22Ω — confirming the switching stage operated within design specification.',
    },
  },
  {
    step: '05',
    name: 'Debug',
    icon: Bug,
    color: '#ef4444',
    headline: 'Identify the actual failure root cause instead of guessing.',
    description:
      'Trace failures methodically. Is it a floating gate? Endianness byte flip? Clock prescaler limitation? Race condition in DMA buffer? Fix the root cause, not the symptom.',
    actionItem: 'Isolate hardware vs firmware faults with systematic loopbacks and probe checkpoints.',
    realExample: {
      project: 'RIS Bias Controller — IIT Ropar',
      text: 'Floating MOSFET gate caused unintended PIN diode conduction at MCU boot. Root cause identified: no pull-down on gate line. Fix: added 100kΩ pull-down resistor. Result: reliable OFF-state.',
    },
  },
  {
    step: '06',
    name: 'Implement',
    icon: Code,
    color: '#a855f7',
    headline: 'Convert the learned solution into reusable hardware/firmware.',
    description:
      'Refactor working prototype code into modular, non-blocking drivers with clean HAL abstractions, defensive timeouts, and clean PCB layouts ready for production.',
    actionItem: 'Package as decoupled driver APIs with structured initialization and error handling.',
    realExample: {
      project: 'STM32 ST7789 Driver',
      text: 'Implemented non-blocking SPI DMA pipeline with windowed address writes and TxCpltCallback ISRs — reducing full-screen fill from ~340ms (polled) to 56ms at 22.5MHz SPI clock.',
    },
  },
  {
    step: '07',
    name: 'Validate',
    icon: CheckCircle2,
    color: '#10b981',
    headline: 'Test edge cases, performance, reliability and real-world behavior.',
    description:
      'Stress test with corner conditions: power cycles, signal noise, disconnected cables, maximum bus frequencies, buffer overruns, and thermal stability.',
    actionItem: 'Benchmark frame rates, measure continuous current draw, and verify long-term reliability.',
    realExample: {
      project: 'STM32 ST7789 Driver',
      text: 'Benchmarked across three SPI configurations: polled (~340ms), DMA @ 11.25MHz (110ms), DMA @ 22.5MHz (56ms). Verified correct colors, no tearing, and stable DMA callbacks under continuous operation.',
    },
  },
];

export default function EngineeringMindset() {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const activeStep = mindsetSteps[activeStepIdx];

  return (
    <section id="mindset" style={{ padding: '6.5rem 0', position: 'relative', background: '#05080e' }}>
      <div className="container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: '3.5rem' }}
        >
          <div className="section-kicker">02 — Signature Engineering Mindset</div>
          <h2 className="section-title">
            How I Solve <em>Problems.</em>
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', maxWidth: '680px', marginTop: '0.8rem' }}>
            A disciplined 7-stage investigative methodology: from unknown problem to validated engineering solution.
          </p>
        </motion.div>

        {/* 7-Step Navigation Pipeline Tabs */}
        <div
          className="mindset-tabs-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
            gap: '0.65rem',
            marginBottom: '2rem',
          }}
        >
          {mindsetSteps.map((step, idx) => {
            const isActive = activeStepIdx === idx;
            const Icon = step.icon;
            return (
              <button
                key={step.step}
                onClick={() => setActiveStepIdx(idx)}
                style={{
                  padding: '0.85rem 0.6rem',
                  borderRadius: 'var(--radius-md)',
                  background: isActive ? '#0d192a' : '#080d15',
                  border: `1px solid ${isActive ? step.color : 'rgba(255, 255, 255, 0.08)'}`,
                  borderTop: `3px solid ${step.color}`,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '0.4rem',
                  transition: 'all 0.2s ease',
                  cursor: 'pointer',
                  boxShadow: isActive ? `0 8px 25px -5px ${step.color}40` : 'none',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: step.color, fontWeight: 700 }}>
                    {step.step}
                  </span>
                  <Icon size={16} color={isActive ? step.color : 'var(--text-muted)'} />
                </div>
                <span
                  style={{
                    fontSize: '0.86rem',
                    fontWeight: 700,
                    color: isActive ? '#ffffff' : 'var(--text-muted)',
                  }}
                >
                  {step.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive Detailed Stage Showcase */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '2rem',
            alignItems: 'stretch',
          }}
        >
          {/* Step Detail Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep.step}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              className="card-solid"
              style={{
                padding: '2.5rem',
                borderRadius: 'var(--radius-lg)',
                borderTop: `3px solid ${activeStep.color}`,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
                  <div
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: 'var(--radius-md)',
                      background: `${activeStep.color}20`,
                      border: `1px solid ${activeStep.color}60`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <activeStep.icon size={22} color={activeStep.color} />
                  </div>
                  <div>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: activeStep.color, fontWeight: 700 }}>
                      STAGE {activeStep.step} OF 07
                    </span>
                    <h3 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#ffffff' }}>
                      {activeStep.name}
                    </h3>
                  </div>
                </div>

                <h4 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#e2e8f0', marginBottom: '1rem', lineHeight: 1.4 }}>
                  {activeStep.headline}
                </h4>

                <p style={{ color: 'var(--text-muted)', fontSize: '0.98rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                  {activeStep.description}
                </p>

                <div
                  style={{
                    padding: '1rem 1.25rem',
                    borderRadius: 'var(--radius-md)',
                    background: '#070c14',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    borderLeft: `3px solid ${activeStep.color}`,
                  }}
                >
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: activeStep.color, fontWeight: 700, display: 'block', marginBottom: '0.25rem' }}>
                    PRACTICAL LAB ACTION:
                  </span>
                  <p style={{ fontSize: '0.88rem', color: '#cbd5e1' }}>
                    {activeStep.actionItem}
                  </p>
                </div>

                {activeStep.realExample && (
                  <div
                    style={{
                      marginTop: '1rem',
                      padding: '1rem 1.25rem',
                      borderRadius: 'var(--radius-md)',
                      background: `${activeStep.color}08`,
                      border: `1px solid ${activeStep.color}30`,
                    }}
                  >
                    <span style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.72rem',
                      color: activeStep.color,
                      fontWeight: 700,
                      display: 'block',
                      marginBottom: '0.3rem',
                      letterSpacing: '0.05em',
                    }}>
                      FROM A REAL PROJECT — {activeStep.realExample.project}
                    </span>
                    <p style={{ fontSize: '0.86rem', color: '#94a3b8', lineHeight: 1.6, fontStyle: 'italic' }}>
                      "{activeStep.realExample.text}"
                    </p>
                  </div>
                )}
              </div>

              {/* Stage Navigation Buttons */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '2rem', paddingTop: '1.25rem', borderTop: '1px solid rgba(255, 255, 255, 0.08)' }}>
                <button
                  onClick={() => setActiveStepIdx((prev) => (prev > 0 ? prev - 1 : mindsetSteps.length - 1))}
                  style={{ fontSize: '0.84rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', cursor: 'pointer' }}
                >
                  ← Previous Stage
                </button>
                <button
                  onClick={() => setActiveStepIdx((prev) => (prev < mindsetSteps.length - 1 ? prev + 1 : 0))}
                  style={{
                    fontSize: '0.84rem',
                    fontFamily: 'var(--font-mono)',
                    color: activeStep.color,
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    cursor: 'pointer',
                  }}
                >
                  Next Stage →
                </button>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Interactive Mindset CLI Terminal Window */}
          <div className="code-window" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <div className="code-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <div className="code-dots">
                  <div className="code-dot dot-red" />
                  <div className="code-dot dot-yellow" />
                  <div className="code-dot dot-green" />
                </div>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-dim)', marginLeft: '0.5rem' }}>
                  investigation-workflow.sh
                </span>
              </div>
              <span style={{ fontSize: '0.72rem', color: 'var(--accent-pcb)' }}>[EXECUTING]</span>
            </div>

            <div className="code-body" style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '1.5rem' }}>
              <div style={{ marginBottom: '1rem', color: 'var(--accent-cyan)' }}>
                $ ask --problem "Unknown System Failure"
              </div>
              <div style={{ color: '#cbd5e1', marginBottom: '1.25rem', paddingLeft: '1rem', borderLeft: '2px solid rgba(6, 182, 212, 0.4)' }}>
                &gt; I don't know yet.
              </div>

              <div style={{ marginBottom: '1rem', color: 'var(--accent-pcb)' }}>
                $ execute --protocol "Engineering Mindset"
              </div>
              <div style={{ color: '#94a3b8', marginBottom: '1.25rem', paddingLeft: '1rem', borderLeft: '2px solid rgba(16, 185, 129, 0.4)', lineHeight: 1.7 }}>
                &gt; 1. Define physical constraints &amp; signals<br />
                &gt; 2. Read register maps &amp; datasheets<br />
                &gt; 3. Build minimal prototype circuit<br />
                &gt; 4. Measure with oscilloscope &amp; logic analyzer<br />
                &gt; 5. Debug root causes (no guessing)<br />
                &gt; 6. Implement modular, non-blocking drivers<br />
                &gt; 7. Validate edge cases &amp; stress conditions
              </div>

              <div style={{ marginBottom: '0.5rem', color: 'var(--accent-amber)' }}>
                $ result --status
              </div>
              <div style={{ color: '#6ee7b7', fontWeight: 700, paddingLeft: '1rem', borderLeft: '2px solid rgba(245, 158, 11, 0.4)' }}>
                ✓ Problem understood.<br />
                ✓ Solution implemented.<br />
                ✓ System validated.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
