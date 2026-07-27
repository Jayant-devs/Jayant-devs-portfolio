import React, { useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ExternalLink, Github, Mic, Music, Scissors, BarChart3, Car, Code, Bot, Video, Hand, Smartphone, ChevronDown, ChevronUp } from 'lucide-react';

import jarvisImg from '../assets/jarvis.png';
import frenziImg from '../assets/frenzi.png';
import opencodeImg from '../assets/opencode.png';
import walkinsalonImg from '../assets/walkinsalon.png';
import placementImg from '../assets/placement.png';
import carpriceImg from '../assets/carprice.png';
import watchpartyImg from '../assets/watchparty.png';
import aircursorImg from '../assets/aircursor.png';
import notesmanagerImg from '../assets/notesmanager.png';
import ProjectModal from './ProjectModal';
import KineticScrollText from './KineticScrollText';

const categories = ['All', 'AI & Voice Systems', 'Machine Learning', 'Full-Stack & Mobile'];

const projectsData = [
  {
    id: 'opencode',
    number: '01',
    categoryTag: 'AI & Voice Systems',
    category: 'AI AGENTS · SYSTEM AUTOMATION',
    title: 'OpenCode Agent Environment',
    description:
      'Custom local AI agent environment with tool-calling for software development & system automation. Executes shell tasks, file management, VS Code integration, browser automation, and Ollama local LLM orchestration.',
    tags: ['Python', 'Ollama', 'Tool Calling', 'Agentic Workflows', 'VS Code', 'Shell Automation'],
    github: 'https://github.com/GoldleoM',
    demo: null,
    image: opencodeImg,
    icon: Bot,
    accent: '#3b82f6',
  },
  {
    id: 'frenzi',
    number: '02',
    categoryTag: 'Machine Learning',
    category: 'MACHINE LEARNING · HAND-CRAFTED ALGORITHM',
    title: 'Frenzi — Audio DNA Recommender',
    description:
      'Content-based music recommender featuring a custom hand-coded feature extraction algorithm operating on 11 audio metrics across 85K+ tracks, cosine similarity vector ranking, FastAPI inference layer, and Docker containerization.',
    tags: ['Custom Math Algorithm', 'FastAPI', 'React', 'Scikit-learn', 'Cosine Similarity', 'Docker'],
    github: 'https://github.com/GoldleoM/Frenzi-Song-Recommending-System',
    demo: 'https://frenzi-22694.web.app/',
    image: frenziImg,
    icon: Music,
    accent: '#6366f1',
  },
  {
    id: 'notesmanager',
    number: '03',
    categoryTag: 'Full-Stack & Mobile',
    category: 'FULL-STACK · AI STUDY ASSISTANT',
    title: 'NotesManager — AI Digital Workspace',
    description:
      'Full-stack intelligent digital notes and document workspace featuring Google Gemini AI assistant for interactive Q&A, PDF book flip viewer, KaTeX math rendering, drag-and-drop subject sorting, and Supabase cloud persistence.',
    tags: ['React 19', 'TypeScript', 'Google Gemini AI', 'Supabase', 'Firebase', 'PDF.js', 'KaTeX', 'Tailwind CSS'],
    github: 'https://github.com/GoldleoM/NotesManager',
    demo: 'https://notes-99a72.web.app/',
    image: notesmanagerImg,
    icon: Code,
    accent: '#8b5cf6',
  },
  {
    id: 'watchparty',
    number: '04',
    categoryTag: 'Full-Stack & Mobile',
    category: 'FULL-STACK · REAL-TIME VIDEO SYNC',
    title: 'WatchParty — Synchronized Video & Chat',
    description:
      'A real-time synchronized video streaming platform allowing multi-client playback across YouTube and HLS/DASH streams, sub-100ms playback state synchronization, Firebase Firestore live chat, and emoji reactions.',
    tags: ['React 18', 'TypeScript', 'Firebase Realtime DB', 'Firestore', 'Tailwind CSS', 'Vite'],
    github: 'https://github.com/GoldleoM/WatchParty',
    demo: 'https://watchparty-d9b26.web.app/',
    image: watchpartyImg,
    icon: Video,
    accent: '#06b6d4',
  },
  {
    id: 'jarvis',
    number: '05',
    categoryTag: 'AI & Voice Systems',
    category: 'AI AGENTS · VOICE INTERFACES',
    title: 'Jarvis Voice Engine',
    description:
      'A locally run, low-latency voice assistant that connects wake-word detection, speech recognition, semantic routing, local skills, and LLM-assisted workflows without cloud dependencies.',
    tags: ['Python', 'faster-whisper', 'Piper TTS', 'CUDA', 'Semantic Routing'],
    github: 'https://github.com/GoldleoM/Jarvis',
    demo: null,
    image: jarvisImg,
    icon: Mic,
    accent: '#0ea5e9',
  },
  {
    id: 'aircursor',
    number: '06',
    categoryTag: 'AI & Voice Systems',
    category: 'COMPUTER VISION · GESTURE CONTROL',
    title: 'AirCursor — Hand Gesture Mouse Control',
    description:
      'Real-time hand tracking and computer vision virtual mouse cursor system using OpenCV, MediaPipe joint coordinates, tip-to-tip pinch gesture triggers, joystick deadzones, and native Win32 API mouse hardware event flags.',
    tags: ['Python', 'OpenCV', 'MediaPipe', 'NumPy', 'Win32 API', 'Computer Vision'],
    github: 'https://github.com/GoldleoM/AirCursor',
    demo: null,
    image: aircursorImg,
    icon: Hand,
    accent: '#10b981',
  },
  {
    id: 'walkinsalon',
    number: '07',
    categoryTag: 'Full-Stack & Mobile',
    category: 'MOBILE APP · QUEUE MANAGEMENT',
    title: 'walkInSalon — On-Demand Booking',
    description:
      'A full-fledged mobile salon discovery and real-time appointment queue management platform built with Flutter and Firebase real-time database synchronizations.',
    tags: ['Flutter', 'Dart', 'Firebase Firestore', 'Real-Time State'],
    github: 'https://github.com/GoldleoM/walkInSalon',
    demo: 'https://walkinsalon.app/',
    image: walkinsalonImg,
    icon: Scissors,
    accent: '#f59e0b',
  },
  {
    id: 'music-player',
    number: '08',
    categoryTag: 'Full-Stack & Mobile',
    category: 'MOBILE APP · AUDIO PLAYER',
    title: 'Music Player — Offline Android App',
    description:
      'Modern offline-first Android & web audio player built with React, Vite, Capacitor Android SDK, IndexedDB, audio visualizer canvas, queue management, and native media store bridges.',
    tags: ['React 18', 'Capacitor', 'Android SDK', 'IndexedDB', 'Tailwind CSS', 'Vite'],
    github: 'https://github.com/GoldleoM/Music-Player',
    demo: null,
    image: frenziImg,
    icon: Smartphone,
    accent: '#a855f7',
  },
  {
    id: 'placement',
    number: '09',
    categoryTag: 'Full-Stack & Mobile',
    category: 'ANALYTICS · DASHBOARD SYSTEM',
    title: 'Placement Tracking & Reports Module',
    description:
      'Production-ready analytics dashboard for university placement tracking. Exposes REST APIs, stores structured student records in MongoDB, and renders real-time statistics.',
    tags: ['JavaScript', 'Node.js', 'Express', 'MongoDB', 'Chart.js'],
    github: 'https://github.com/GoldleoM/Placement-Tracking-Reports-Module',
    demo: null,
    image: placementImg,
    icon: BarChart3,
    accent: '#ec4899',
  },
  {
    id: 'car-price',
    number: '10',
    categoryTag: 'Machine Learning',
    category: 'MACHINE LEARNING · VALUATION MODEL',
    title: 'Car Price Predictor Engine',
    description:
      'Predictive machine learning regression model built to estimate used car valuation with feature extraction, data cleansing, and regression algorithms.',
    tags: ['Python', 'Jupyter', 'Pandas', 'Scikit-learn', 'Regression'],
    github: 'https://github.com/GoldleoM/Car_Price_Predictor',
    demo: null,
    image: carpriceImg,
    icon: Car,
    accent: '#10b981',
  },
];

function LayeredProjectCard({ project, index, onOpenModal }) {
  const [isHovered, setIsHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseX = useSpring(x, { stiffness: 400, damping: 25 });
  const mouseY = useSpring(y, { stiffness: 400, damping: 25 });

  const rotateX = useTransform(mouseY, [-0.5, 0.5], ['10deg', '-10deg']);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], ['-10deg', '10deg']);

  const imgShiftX = useTransform(mouseX, [-0.5, 0.5], ['-12px', '12px']);
  const imgShiftY = useTransform(mouseY, [-0.5, 0.5], ['-12px', '12px']);
  const badgeZ = useTransform(mouseX, [-0.5, 0.5], ['15px', '25px']);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  const IconComponent = project.icon;

  return (
    <div style={{ perspective: '1200px', height: '100%' }}>
      <motion.div
        className="card-solid"
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{
          borderRadius: 'var(--radius-lg)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          height: '100%',
          transformStyle: 'preserve-3d',
          rotateX,
          rotateY,
          borderColor: isHovered ? project.accent : 'rgba(59, 130, 246, 0.2)',
          boxShadow: isHovered
            ? `0 20px 45px -15px ${project.accent}35, 0 0 0 1px ${project.accent}66`
            : '0 14px 40px -10px rgba(0, 0, 0, 0.8)',
          transition: 'border-color 0.25s ease, box-shadow 0.25s ease',
          cursor: 'pointer',
        }}
        onClick={() => onOpenModal(project)}
      >
        {/* Visual Banner */}
        <div
          style={{
            position: 'relative',
            height: '220px',
            width: '100%',
            overflow: 'hidden',
            background: '#0b1120',
            transformStyle: 'preserve-3d',
          }}
        >
          <motion.img
            src={project.image}
            alt={`${project.title} Visual`}
            style={{
              width: '115%',
              height: '115%',
              objectFit: 'cover',
              x: imgShiftX,
              y: imgShiftY,
              scale: isHovered ? 1.08 : 1,
              transition: 'scale 0.4s ease',
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to bottom, rgba(5, 8, 17, 0.15) 0%, rgba(5, 8, 17, 0.95) 100%)',
            }}
          />

          {/* Badges */}
          <motion.div
            style={{
              position: 'absolute',
              top: '1rem',
              left: '1rem',
              right: '1rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              translateZ: badgeZ,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.38rem 0.85rem',
                borderRadius: 'var(--radius-sm)',
                background: '#0b1120',
                border: `1px solid ${isHovered ? project.accent : 'rgba(255, 255, 255, 0.1)'}`,
                fontSize: '0.72rem',
                fontFamily: 'var(--font-mono)',
                color: isHovered ? '#ffffff' : project.accent,
                fontWeight: 600,
                boxShadow: isHovered ? `0 0 15px ${project.accent}40` : 'none',
                transition: 'all 0.25s ease',
              }}
            >
              <IconComponent size={14} />
              <span>{project.category}</span>
            </div>

            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.9rem',
                fontWeight: 700,
                color: '#ffffff',
                background: '#0b1120',
                padding: '0.2rem 0.55rem',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
              }}
            >
              {project.number}
            </span>
          </motion.div>
        </div>

        {/* Content Body */}
        <div style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', flexGrow: 1, justifyContent: 'space-between' }}>
          <div>
            <h3
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.38rem',
                fontWeight: 800,
                color: '#ffffff',
                marginBottom: '0.6rem',
                lineHeight: 1.25,
              }}
            >
              {project.title}
            </h3>

            <p
              style={{
                color: 'var(--text-muted)',
                fontSize: '0.92rem',
                lineHeight: 1.6,
                marginBottom: '1.5rem',
              }}
            >
              {project.description}
            </p>
          </div>

          <div>
            <div className="tag-list" style={{ marginBottom: '1.25rem' }}>
              {project.tags.map((tag) => (
                <span key={tag} className="tag-item">
                  {tag}
                </span>
              ))}
            </div>

            <div
              style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => onOpenModal(project)}
                className="btn-outline"
                style={{ padding: '0.48rem 0.95rem', fontSize: '0.85rem' }}
              >
                <Code size={14} />
                <span>Code & Details</span>
              </button>

              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary"
                  style={{ padding: '0.48rem 0.95rem', fontSize: '0.85rem' }}
                >
                  <span>Live App</span>
                  <ExternalLink size={14} />
                </a>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

const INITIAL_PROJECTS_COUNT = 6;

export default function Projects() {
  const [activeTab, setActiveTab] = useState('All');
  const [showAll, setShowAll] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const matchingProjects =
    activeTab === 'All'
      ? projectsData
      : projectsData.filter((p) => p.categoryTag === activeTab);

  const hasMore = matchingProjects.length > INITIAL_PROJECTS_COUNT;
  const displayedProjects =
    !showAll && hasMore
      ? matchingProjects.slice(0, INITIAL_PROJECTS_COUNT)
      : matchingProjects;

  const handleTabChange = (cat) => {
    setActiveTab(cat);
  };

  return (
    <section id="work" style={{ padding: '6.5rem 0', position: 'relative' }}>
      <KineticScrollText text="SELECTED WORK // RESUME PROJECTS & SYSTEMS" direction={1} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: '2.5rem' }}
        >
          <div className="section-kicker">02 — Selected Work</div>
          <h2 className="section-title">
            Featured software & machine learning systems.
          </h2>
        </motion.div>

        {/* Filter Tabs */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            flexWrap: 'wrap',
            marginBottom: '3rem',
          }}
        >
          {categories.map((cat) => {
            const isActive = activeTab === cat;
            return (
              <button
                key={cat}
                onClick={() => handleTabChange(cat)}
                style={{
                  position: 'relative',
                  padding: '0.55rem 1.2rem',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.88rem',
                  fontWeight: 600,
                  color: isActive ? '#ffffff' : 'var(--text-muted)',
                  background: isActive ? '#2563eb' : '#0b1120',
                  border: '1px solid',
                  borderColor: isActive ? '#3b82f6' : 'rgba(255, 255, 255, 0.1)',
                  transition: 'all 0.25s ease',
                }}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeCategoryTab"
                    style={{
                      position: 'absolute',
                      inset: 0,
                      borderRadius: 'var(--radius-full)',
                      background: '#2563eb',
                      zIndex: -1,
                    }}
                    transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                  />
                )}
                <span>{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Grid */}
        <motion.div
          layout
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '2rem',
          }}
        >
          <AnimatePresence mode="popLayout">
            {displayedProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
              >
                <LayeredProjectCard
                  project={project}
                  index={idx}
                  onOpenModal={(p) => setSelectedProject(p)}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* View More / GitHub Actions */}
        {hasMore && (
          <motion.div
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '1rem',
              marginTop: '3.5rem',
              flexWrap: 'wrap',
            }}
          >
            <button
              onClick={() => setShowAll((prev) => !prev)}
              className="btn-primary"
              style={{
                padding: '0.85rem 1.8rem',
                fontSize: '0.95rem',
                borderRadius: 'var(--radius-full)',
                boxShadow: '0 10px 30px -10px rgba(37, 99, 235, 0.5)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem',
              }}
            >
              <span>
                {showAll
                  ? 'Show Featured Only'
                  : `View All Projects (${matchingProjects.length})`}
              </span>
              {showAll ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </button>

            <a
              href="https://github.com/GoldleoM"
              target="_blank"
              rel="noreferrer"
              className="btn-outline"
              style={{
                padding: '0.85rem 1.8rem',
                fontSize: '0.95rem',
                borderRadius: 'var(--radius-full)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem',
              }}
            >
              <Github size={18} />
              <span>Explore GitHub</span>
            </a>
          </motion.div>
        )}
      </div>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}

