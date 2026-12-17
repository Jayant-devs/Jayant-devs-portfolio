import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ExternalLink,
  Github,
  Cpu,
  Activity,
  Bug,
  BookOpen,
  Layers,
  CheckCircle2,
  Copy,
  Check,
  Image as ImageIcon,
  Video,
  Wrench,
  AlertTriangle,
} from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  const [activeTab, setActiveTab] = useState('overview');
  const [copiedCode, setCopiedCode] = useState(false);
  const [selectedPhotoIdx, setSelectedPhotoIdx] = useState(0);

  // Reset tab & selected photo when switching projects
  useEffect(() => {
    setActiveTab('overview');
    setSelectedPhotoIdx(0);
    setCopiedCode(false);
  }, [project?.id]);

  // Lock body scroll while modal is open
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  // Close on Escape key
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  if (!project) return null;

  const hasPhotos = Array.isArray(project.gallery) && project.gallery.length > 0;
  const hasVideo = Boolean(project.demoVideo);
  const hasMedia = hasPhotos || hasVideo;

  const mediaLabel = hasVideo
    ? `Photos & Demo (${project.gallery?.length || 0})`
    : `Bench Photos (${project.gallery?.length || 0})`;

  const tabs = [
    { id: 'overview', label: 'System Overview', shortLabel: 'Overview' },
    { id: 'architecture', label: 'Architecture & Code', shortLabel: 'Arch.' },
    { id: 'measurements', label: 'Experimental Results', shortLabel: 'Results' },
    ...(hasMedia ? [{ id: 'photos', label: mediaLabel, shortLabel: hasVideo ? 'Media' : 'Photos' }] : []),
    { id: 'debugging', label: 'Debug & Next Steps', shortLabel: 'Debug' },
  ];

  const handleCopyCode = () => {
    if (project.circuitSnippet) {
      navigator.clipboard.writeText(project.circuitSnippet);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    }
  };

  return (
    <AnimatePresence>
      {/* ── Backdrop ── */}
      <motion.div
        key="backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(4, 7, 12, 0.92)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          zIndex: 1000,
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'center',
          overflowY: 'auto',
          padding: '0',
        }}
      >
        {/* ── Modal panel ── */}
        <motion.div
          key="panel"
          initial={{ opacity: 0, scale: 0.96, y: 28 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 28 }}
          transition={{ type: 'spring', damping: 28, stiffness: 380 }}
          onClick={(e) => e.stopPropagation()}
          className="modal-panel"
          style={{
            width: '100%',
            maxWidth: '880px',
            background: '#070c14',
            border: `1px solid ${project.accent || 'rgba(16,185,129,0.4)'}`,
            borderTop: `4px solid ${project.accent || '#10b981'}`,
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {/* ── STICKY HEADER ── */}
          <div
            style={{
              padding: '1.15rem 1.25rem 0.9rem',
              borderBottom: '1px solid rgba(255,255,255,0.08)',
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
              gap: '0.75rem',
              background: '#070c14',
              position: 'sticky',
              top: 0,
              zIndex: 12,
            }}
          >
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.45rem', marginBottom: '0.4rem' }}>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.71rem',
                    fontWeight: 700,
                    padding: '0.18rem 0.5rem',
                    borderRadius: 'var(--radius-sm)',
                    background: `${project.accent}25`,
                    color: project.accent,
                    border: `1px solid ${project.accent}50`,
                    flexShrink: 0,
                  }}
                >
                  {project.badge || project.categoryTag}
                </span>
                <span
                  style={{
                    fontSize: '0.74rem',
                    fontFamily: 'var(--font-mono)',
                    color: 'var(--text-dim)',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                    maxWidth: '380px',
                  }}
                >
                  {project.domain}
                </span>
              </div>

              <h2
                style={{
                  fontSize: 'clamp(1.05rem, 3.5vw, 1.6rem)',
                  fontWeight: 800,
                  color: '#ffffff',
                  lineHeight: 1.25,
                  wordBreak: 'break-word',
                }}
              >
                {project.title}
              </h2>

              {project.institution && (
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.25rem', lineHeight: 1.4 }}>
                  {project.institution}
                  {project.role && (
                    <>
                      {' '}
                      · <span style={{ color: '#cbd5e1' }}>{project.role}</span>
                    </>
                  )}
                </p>
              )}
            </div>

            <button
              onClick={onClose}
              aria-label="Close case study"
              style={{
                flexShrink: 0,
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                background: '#0e1726',
                border: '1px solid rgba(255,255,255,0.12)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--text-muted)',
                cursor: 'pointer',
              }}
            >
              <X size={17} />
            </button>
          </div>

          {/* ── TABS BAR ── */}
          <div
            className="modal-tabs"
            style={{
              background: '#0a101b',
              borderBottom: '1px solid rgba(255,255,255,0.08)',
              display: 'flex',
              gap: '0.3rem',
              padding: '0.55rem 1.25rem',
              overflowX: 'auto',
              WebkitOverflowScrolling: 'touch',
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
              position: 'sticky',
              top: 0,
              zIndex: 11,
            }}
          >
            {tabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    flexShrink: 0,
                    padding: '0.38rem 0.85rem',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '0.8rem',
                    fontFamily: 'var(--font-mono)',
                    fontWeight: 600,
                    background: active ? `${project.accent}28` : 'transparent',
                    color: active ? '#ffffff' : 'var(--text-muted)',
                    border: `1px solid ${active ? project.accent : 'transparent'}`,
                    cursor: 'pointer',
                    transition: 'all 0.18s ease',
                    whiteSpace: 'nowrap',
                  }}
                >
                  <span className="tab-full">{tab.label}</span>
                  <span className="tab-short">{tab.shortLabel}</span>
                </button>
              );
            })}
          </div>

          {/* ── SCROLLABLE BODY ── */}
          <div
            style={{
              flex: 1,
              overflowY: 'auto',
              WebkitOverflowScrolling: 'touch',
              padding: '1.4rem 1.25rem',
            }}
          >
            {activeTab === 'overview' && (
              <motion.div
                key="ov"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ display: 'flex', flexDirection: 'column', gap: '1.4rem' }}
              >
                <Block label="01 — PROBLEM STATEMENT" color="var(--accent-amber)" icon={<Activity size={14} />}>
                  <p style={{ color: '#cbd5e1', fontSize: '0.93rem', lineHeight: 1.7 }}>{project.problem}</p>
                </Block>

                <Block label="02 — APPROACH & IMPLEMENTATION" color="var(--accent-pcb)" icon={<Cpu size={14} />}>
                  <p style={{ color: '#cbd5e1', fontSize: '0.93rem', lineHeight: 1.7 }}>{project.approach}</p>
                </Block>

                {project.contributions && project.contributions.length > 0 && (
                  <Block label="03 — MY INDIVIDUAL CONTRIBUTIONS" color="var(--accent-cyan)" icon={<Wrench size={14} />}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                      {project.contributions.map((item, idx) => (
                        <div
                          key={idx}
                          style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '0.55rem',
                            fontSize: '0.9rem',
                            color: '#e2e8f0',
                            lineHeight: 1.55,
                          }}
                        >
                          <CheckCircle2 size={14} color="var(--accent-cyan)" style={{ marginTop: '0.25rem', flexShrink: 0 }} />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </Block>
                )}

                {hasMedia && (
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.55rem' }}>
                      <FieldLabel icon={<ImageIcon size={14} />} color={project.accent}>
                        HARDWARE PHOTOS {hasVideo ? '& DEMO VIDEO' : `(${project.gallery.length})`}
                      </FieldLabel>
                      <button
                        onClick={() => setActiveTab('photos')}
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.74rem',
                          color: project.accent,
                          fontWeight: 700,
                          cursor: 'pointer',
                        }}
                      >
                        {hasVideo ? 'Watch Demo & Gallery →' : 'Open Full Gallery →'}
                      </button>
                    </div>
                    {hasPhotos && (
                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                          gap: '0.75rem',
                        }}
                      >
                        {project.gallery.map((photo, idx) => (
                          <button
                            key={photo.title}
                            onClick={() => {
                              setSelectedPhotoIdx(idx);
                              setActiveTab('photos');
                            }}
                            style={{
                              textAlign: 'left',
                              background: '#09111e',
                              border: '1px solid rgba(255,255,255,0.08)',
                              borderRadius: 'var(--radius-sm)',
                              overflow: 'hidden',
                              cursor: 'pointer',
                            }}
                          >
                            <img
                              src={photo.src}
                              alt={photo.title}
                              style={{ width: '100%', height: '120px', objectFit: 'cover', display: 'block' }}
                            />
                            <div
                              style={{
                                padding: '0.5rem 0.65rem',
                                fontSize: '0.75rem',
                                fontFamily: 'var(--font-mono)',
                                color: '#e2e8f0',
                                lineHeight: 1.35,
                              }}
                            >
                              {photo.title}
                            </div>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                <div>
                  <FieldLabel>HARDWARE, SOFTWARE &amp; PERIPHERALS USED</FieldLabel>
                  <div className="tag-list">
                    {project.technologies.map((t) => (
                      <span key={t} className="tag-item">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'architecture' && (
              <motion.div
                key="ar"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ display: 'flex', flexDirection: 'column', gap: '1.4rem' }}
              >
                <div>
                  <FieldLabel icon={<Layers size={14} />} color="var(--accent-cyan)">
                    SYSTEM ARCHITECTURE BREAKDOWN
                  </FieldLabel>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                    {project.architecture.map((layer, idx) => (
                      <div
                        key={idx}
                        style={{
                          padding: '0.8rem 0.95rem',
                          borderRadius: 'var(--radius-sm)',
                          background: '#09101b',
                          border: '1px solid rgba(6,182,212,0.2)',
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '0.6rem',
                        }}
                      >
                        <span
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.72rem',
                            color: 'var(--accent-cyan)',
                            fontWeight: 700,
                            flexShrink: 0,
                            marginTop: '0.18rem',
                          }}
                        >
                          [{String(idx + 1).padStart(2, '0')}]
                        </span>
                        <span style={{ fontSize: '0.89rem', color: '#e2e8f0', lineHeight: 1.55 }}>{layer}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {project.circuitSnippet && (
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        flexWrap: 'wrap',
                        gap: '0.35rem',
                        marginBottom: '0.5rem',
                      }}
                    >
                      <FieldLabel>FIRMWARE / IMPLEMENTATION SNIPPET</FieldLabel>
                      <button
                        onClick={handleCopyCode}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.3rem',
                          fontSize: '0.73rem',
                          fontFamily: 'var(--font-mono)',
                          color: copiedCode ? '#10b981' : 'var(--text-muted)',
                          cursor: 'pointer',
                        }}
                      >
                        {copiedCode ? <Check size={12} /> : <Copy size={12} />}
                        {copiedCode ? 'Copied!' : 'Copy'}
                      </button>
                    </div>
                    <div className="code-window">
                      <div className="code-header">
                        <div className="code-dots">
                          <div className="code-dot dot-red" />
                          <div className="code-dot dot-yellow" />
                          <div className="code-dot dot-green" />
                        </div>
                        <span style={{ fontSize: '0.72rem' }}>firmware_core.c</span>
                      </div>
                      <div style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
                        <pre className="code-body" style={{ fontSize: '0.76rem', margin: 0 }}>
                          <code>{project.circuitSnippet}</code>
                        </pre>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {activeTab === 'measurements' && (
              <motion.div
                key="me"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}
              >
                <FieldLabel icon={<Activity size={14} />} color="var(--accent-pcb)">
                  EXPERIMENTAL RESULTS &amp; MEASURED BENCHMARKS
                </FieldLabel>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))', gap: '0.9rem' }}>
                  {project.measurements.map((m, idx) => (
                    <div key={idx} className="metric-box" style={{ borderTop: `3px solid ${project.accent}` }}>
                      <div className="metric-label">{m.label}</div>
                      <div className="metric-value" style={{ color: project.accent, fontSize: 'clamp(1.15rem, 3.6vw, 1.55rem)' }}>
                        {m.value}
                      </div>
                      <p style={{ fontSize: '0.76rem', color: 'var(--text-dim)', marginTop: '0.25rem' }}>{m.detail}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'photos' && hasMedia && (
              <motion.div
                key="ph"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ display: 'flex', flexDirection: 'column', gap: '1.35rem' }}
              >
                {hasVideo && (
                  <div>
                    <FieldLabel icon={<Video size={14} />} color={project.accent}>
                      HARDWARE BENCHMARK VIDEO DEMO
                    </FieldLabel>
                    <div
                      style={{
                        background: '#05080f',
                        border: `1px solid ${project.accent}45`,
                        borderRadius: 'var(--radius-md)',
                        overflow: 'hidden',
                      }}
                    >
                      <video
                        src={project.demoVideo}
                        poster={project.coverImage}
                        controls
                        playsInline
                        preload="metadata"
                        style={{
                          width: '100%',
                          maxHeight: '420px',
                          background: '#04070c',
                          display: 'block',
                        }}
                      />
                      {project.demoVideoCaption && (
                        <div style={{ padding: '0.85rem 1.05rem', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                          <p style={{ fontSize: '0.86rem', color: '#cbd5e1', lineHeight: 1.55 }}>
                            {project.demoVideoCaption}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {hasPhotos && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
                    <FieldLabel icon={<ImageIcon size={14} />} color={project.accent}>
                      HARDWARE PHOTOGRAPHS, SCHEMATICS &amp; CONFIG CAPTURES
                    </FieldLabel>

                    {/* Primary Active Photo */}
                    <div
                      style={{
                        background: '#05080f',
                        border: `1px solid ${project.accent}40`,
                        borderRadius: 'var(--radius-md)',
                        overflow: 'hidden',
                      }}
                    >
                      <img
                        src={project.gallery[selectedPhotoIdx]?.src}
                        alt={project.gallery[selectedPhotoIdx]?.title}
                        style={{
                          width: '100%',
                          maxHeight: '420px',
                          objectFit: 'contain',
                          background: '#04070c',
                          display: 'block',
                        }}
                      />
                      <div style={{ padding: '0.95rem 1.1rem', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                        <div
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.82rem',
                            fontWeight: 700,
                            color: project.accent,
                            marginBottom: '0.3rem',
                          }}
                        >
                          [{String(selectedPhotoIdx + 1).padStart(2, '0')} / {String(project.gallery.length).padStart(2, '0')}]{' '}
                          {project.gallery[selectedPhotoIdx]?.title}
                        </div>
                        <p style={{ fontSize: '0.87rem', color: '#cbd5e1', lineHeight: 1.6 }}>
                          {project.gallery[selectedPhotoIdx]?.caption}
                        </p>
                      </div>
                    </div>

                    {/* Thumbnail Selector */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '0.75rem' }}>
                      {project.gallery.map((photo, idx) => {
                        const isSelected = idx === selectedPhotoIdx;
                        return (
                          <button
                            key={photo.title}
                            onClick={() => setSelectedPhotoIdx(idx)}
                            style={{
                              textAlign: 'left',
                              background: isSelected ? '#0f1b2d' : '#080e18',
                              border: `1.5px solid ${isSelected ? project.accent : 'rgba(255,255,255,0.08)'}`,
                              borderRadius: 'var(--radius-sm)',
                              overflow: 'hidden',
                              cursor: 'pointer',
                              transition: 'all 0.18s ease',
                            }}
                          >
                            <img
                              src={photo.src}
                              alt={photo.title}
                              style={{ width: '100%', height: '90px', objectFit: 'cover', display: 'block', opacity: isSelected ? 1 : 0.72 }}
                            />
                            <div
                              style={{
                                padding: '0.45rem 0.6rem',
                                fontFamily: 'var(--font-mono)',
                                fontSize: '0.72rem',
                                fontWeight: isSelected ? 700 : 500,
                                color: isSelected ? '#ffffff' : 'var(--text-muted)',
                                lineHeight: 1.35,
                              }}
                            >
                              {photo.title}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {activeTab === 'debugging' && (
              <motion.div
                key="db"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ display: 'flex', flexDirection: 'column', gap: '1.4rem' }}
              >
                <div>
                  <FieldLabel icon={<Bug size={14} />} color="#ef4444">
                    CHALLENGES &amp; ROOT-CAUSE DEBUGGING JOURNAL
                  </FieldLabel>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                    {project.debugging.map((bug, idx) => (
                      <div
                        key={idx}
                        style={{
                          padding: '0.85rem 0.95rem',
                          borderRadius: 'var(--radius-sm)',
                          background: '#0d1017',
                          borderLeft: '3px solid #ef4444',
                          fontSize: '0.89rem',
                          color: '#e2e8f0',
                          lineHeight: 1.6,
                        }}
                      >
                        {bug}
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <FieldLabel icon={<BookOpen size={14} />} color="var(--accent-pcb)">
                    KEY TAKEAWAYS
                  </FieldLabel>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {project.lessons.map((lesson, idx) => (
                      <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.89rem', color: '#cbd5e1' }}>
                        <CheckCircle2 size={14} color="var(--accent-pcb)" style={{ marginTop: '0.22rem', flexShrink: 0 }} />
                        <span>{lesson}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {project.limitations && project.limitations.length > 0 && (
                  <div>
                    <FieldLabel icon={<AlertTriangle size={14} />} color="var(--accent-amber)">
                      LIMITATIONS &amp; FUTURE IMPROVEMENTS
                    </FieldLabel>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                      {project.limitations.map((item, idx) => (
                        <div
                          key={idx}
                          style={{
                            padding: '0.8rem 0.95rem',
                            borderRadius: 'var(--radius-sm)',
                            background: '#0c121c',
                            borderLeft: '3px solid var(--accent-amber)',
                            fontSize: '0.88rem',
                            color: '#cbd5e1',
                            lineHeight: 1.55,
                          }}
                        >
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </div>

          {/* ── STICKY FOOTER ── */}
          <div
            style={{
              padding: '0.9rem 1.25rem',
              borderTop: '1px solid rgba(255,255,255,0.08)',
              background: '#060a10',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '0.65rem',
              position: 'sticky',
              bottom: 0,
              zIndex: 12,
            }}
          >
            <span style={{ fontSize: '0.72rem', fontFamily: 'var(--font-mono)', color: '#6ee7b7' }}>
              {project.footerStatus || '✓ VERIFIED HARDWARE / FIRMWARE'}
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline"
                  style={{ padding: '0.45rem 0.9rem', fontSize: '0.8rem' }}
                >
                  <Github size={14} />
                  <span>GitHub</span>
                  <ExternalLink size={11} style={{ opacity: 0.7 }} />
                </a>
              )}
              <button onClick={onClose} className="btn-primary" style={{ padding: '0.45rem 1rem', fontSize: '0.8rem' }}>
                Close
              </button>
            </div>
          </div>
        </motion.div>

        {/* ── Responsive overrides ── */}
        <style key="modal-css">{`
          .modal-tabs::-webkit-scrollbar { display: none; }

          .tab-short { display: none; }
          .tab-full  { display: inline; }
          @media (max-width: 480px) {
            .tab-short { display: inline; }
            .tab-full  { display: none; }
          }

          .modal-panel {
            min-height: 100dvh;
            border-radius: 0;
            box-shadow: none;
          }

          @media (min-width: 600px) {
            .modal-panel {
              min-height: unset !important;
              max-height: 88vh !important;
              margin: 4vh auto !important;
              border-radius: var(--radius-lg) !important;
              box-shadow: 0 30px 70px -15px rgba(0,0,0,0.95) !important;
            }
            .modal-panel > div:nth-child(4) {
              max-height: calc(88vh - 240px);
            }
          }

          @media (min-width: 600px) and (max-width: 860px) {
            .modal-panel { margin: 4vh 1.5rem !important; width: auto !important; }
          }
        `}</style>
      </motion.div>
    </AnimatePresence>
  );
}

function FieldLabel({ icon, color = 'var(--text-dim)', children }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.38rem',
        fontFamily: 'var(--font-mono)',
        fontSize: '0.78rem',
        fontWeight: 700,
        color,
        marginBottom: '0.6rem',
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
      }}
    >
      {icon}
      {children}
    </div>
  );
}

function Block({ label, color = 'var(--text-dim)', icon, children }) {
  return (
    <div>
      <FieldLabel icon={icon} color={color}>
        {label}
      </FieldLabel>
      <div style={{ background: '#0a111e', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid rgba(255,255,255,0.06)' }}>
        {children}
      </div>
    </div>
  );
}
