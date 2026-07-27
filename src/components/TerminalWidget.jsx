import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, X, Minus } from 'lucide-react';

const QUOTES = [
  '"Simplicity is prerequisite for reliability." — Edsger W. Dijkstra',
  '"First, solve the problem. Then, write the code." — John Johnson',
  '"In AI systems, prompt engineering is key, but architecture is king." — Aaron Jain',
  '"There are 10 types of people in the world: those who understand binary, and those who don\'t."',
  '"Make it work, make it right, make it fast." — Kent Beck',
];

const SKILL_RADAR = `
    [AI & System Architecture Radar]
              AI Agents (95%)
                   ▲
                   │
  Computer Vision ─┼─ Vector Math (92%)
        (90%)      │
                   ▼
            Full-Stack (90%)
`;

const MATRIX_RAIN = `
01000001 01000001 01010010 01001111 01001110
[MATRIX MODE ACTIVATED]
01001010 01000001 01001001 01001110
SYSTEM INFRASTRUCTURE RUNNING AT 100% EFFICIENCY.
`;

const COMMANDS = {
  help: `Available Commands:
  • whoami     - Display engineering bio & education details
  • skills     - List core technical stack & ML frameworks
  • projects   - Showcase selected resume systems
  • leetcode   - View problem-solving telemetry summary
  • quote      - Print random tech wisdom & engineering quote
  • radar      - View ASCII skill radar graph
  • matrix     - Execute Matrix hyperdrive protocol
  • contact    - Get email & social links
  • clear      - Clear terminal history
  • exit       - Close terminal widget`,

  whoami: `Aaron Jain
AI Systems & Machine Learning Engineer
Education: B.Tech in CSE @ LNMIIT (2024 - 2028 | CGPA: 6.81)
Location: Jaipur, India
GitHub: github.com/GoldleoM | LinkedIn: linkedin.com/in/aaron-jain`,

  skills: `Technical Stack:
  [Languages]       C/C++, Python, Java
  [Machine Learning] Scikit-learn, Pandas, NumPy, Regression, Cosine Similarity
  [AI Systems]      Ollama, Local LLMs, Agentic Workflows, Tool Calling, CUDA
  [Web & Cloud]      FastAPI, React, Flutter, Node.js, Firebase, Docker`,

  projects: `Selected Featured Systems:
  1. OpenCode Agent Environment (Ollama, Tool Calling, System Automation)
  2. Frenzi — Audio DNA Recommender (FastAPI, 85K Tracks, Cosine Vector Search)
  3. WatchParty (React 18, TypeScript, Firebase Realtime Sync)
  4. Jarvis Voice Engine (Porcupine Wake, faster-whisper CUDA, Piper TTS)
  5. AirCursor (OpenCV, MediaPipe, Win32 API Gesture Mouse)`,

  leetcode: `LeetCode Telemetry (@erK8DJ0FyA):
  • Total Solved: 85 Problems (38 Easy, 45 Medium, 2 Hard)
  • Active Streak: 4 Days | Max Streak: 7 Days
  • Total Active Days: 33 Days`,

  radar: SKILL_RADAR,

  matrix: MATRIX_RAIN,

  contact: `Contact Details:
  • Email:    aaronjain100@gmail.com
  • GitHub:   https://github.com/GoldleoM
  • LinkedIn: https://www.linkedin.com/in/aaron-jain`,
};

export default function TerminalWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    { type: 'system', text: 'Aaron Jain OS Terminal [Version 2.4.0]' },
    { type: 'system', text: 'Type "help", "matrix" or "whoami" to start. Press Ctrl + ` to toggle. Use ↑/↓ for command history.' },
  ]);
  const [commandHistory, setCommandHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const bottomRef = useRef(null);

  // Global Keyboard Shortcut: Ctrl + ` (backtick) or Cmd + `
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && (e.key === '`' || e.code === 'Backquote')) {
        e.preventDefault();
        setIsOpen((prev) => !prev);
        setIsMinimized(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (isOpen && !isMinimized) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [history, isOpen, isMinimized]);

  // Terminal Arrow Up / Arrow Down Command History Navigation
  const handleInputKeyDown = (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length === 0) return;
      const nextIndex = historyIndex === -1 ? commandHistory.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(nextIndex);
      setInput(commandHistory[nextIndex] || '');
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (commandHistory.length === 0 || historyIndex === -1) return;
      const nextIndex = historyIndex + 1;
      if (nextIndex >= commandHistory.length) {
        setHistoryIndex(-1);
        setInput('');
      } else {
        setHistoryIndex(nextIndex);
        setInput(commandHistory[nextIndex] || '');
      }
    }
  };

  const handleCommand = (e) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    if (!cmd) return;

    // Save to command history buffer
    setCommandHistory((prev) => [...prev, input.trim()]);
    setHistoryIndex(-1);

    const newHistory = [...history, { type: 'user', text: `$ ${input}` }];

    if (cmd === 'clear') {
      setHistory([]);
      setInput('');
      return;
    }

    if (cmd === 'exit') {
      setIsOpen(false);
      setInput('');
      return;
    }

    if (cmd === 'quote') {
      const randomQuote = QUOTES[Math.floor(Math.random() * QUOTES.length)];
      newHistory.push({ type: 'output', text: randomQuote });
    } else if (COMMANDS[cmd]) {
      newHistory.push({ type: 'output', text: COMMANDS[cmd] });
    } else {
      newHistory.push({
        type: 'error',
        text: `Command not found: "${cmd}". Type "help" for a list of available commands.`,
      });
    }

    setHistory(newHistory);
    setInput('');
  };

  return (
    <>
      {/* Floating Toggle Button */}
      <motion.button
        onClick={() => {
          setIsOpen(!isOpen);
          setIsMinimized(false);
        }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        style={{
          position: 'fixed',
          bottom: '2rem',
          right: '2rem',
          zIndex: 1000,
          padding: '0.85rem 1.35rem',
          borderRadius: 'var(--radius-full)',
          background: '#0d121f',
          border: '1px solid rgba(59, 130, 246, 0.4)',
          color: '#ffffff',
          boxShadow: '0 10px 30px -10px rgba(59, 130, 246, 0.4)',
          display: 'flex',
          alignItems: 'center',
          gap: '0.65rem',
          cursor: 'pointer',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.85rem',
          fontWeight: 600,
        }}
      >
        <Terminal size={18} color="var(--accent-blue)" />
        <span>CLI Shell</span>
        <span
          style={{
            fontSize: '0.7rem',
            padding: '0.15rem 0.4rem',
            borderRadius: 'var(--radius-sm)',
            background: '#070a12',
            color: 'var(--text-dim)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
          }}
        >
          Ctrl+`
        </span>
      </motion.button>

      {/* Terminal Overlay Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
              height: isMinimized ? '52px' : 'min(500px, 80vh)',
            }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 350, damping: 25 }}
            style={{
              position: 'fixed',
              bottom: '5.5rem',
              right: '2rem',
              width: 'min(90vw, 560px)',
              zIndex: 1001,
              borderRadius: 'var(--radius-lg)',
              overflow: 'hidden',
              background: '#070a12',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.9), 0 0 30px rgba(59, 130, 246, 0.2)',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {/* Header Titlebar */}
            <div
              style={{
                padding: '0.75rem 1.25rem',
                background: '#0d121f',
                borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                cursor: 'pointer',
                userSelect: 'none',
              }}
              onClick={() => setIsMinimized(!isMinimized)}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ef4444' }} />
                  <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#f59e0b' }} />
                  <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#10b981' }} />
                </div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: '#ffffff', fontWeight: 600 }}>
                  aaron@portfolio:~$
                </span>
                <span style={{ fontSize: '0.7rem', fontFamily: 'var(--font-mono)', color: 'var(--text-dim)' }}>
                  [Ctrl + `]
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsMinimized(!isMinimized);
                  }}
                  style={{ color: 'var(--text-dim)', padding: '0.2rem' }}
                >
                  <Minus size={14} />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsOpen(false);
                  }}
                  style={{ color: 'var(--text-dim)', padding: '0.2rem' }}
                >
                  <X size={14} />
                </button>
              </div>
            </div>

            {/* Terminal Body */}
            {!isMinimized && (
              <div
                style={{
                  padding: '1.25rem',
                  overflowY: 'auto',
                  flexGrow: 1,
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.83rem',
                  lineHeight: 1.6,
                  color: '#e2e8f0',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.65rem',
                }}
              >
                {history.map((item, idx) => (
                  <div
                    key={idx}
                    style={{
                      whiteSpace: 'pre-wrap',
                      color:
                        item.type === 'user'
                          ? '#3b82f6'
                          : item.type === 'error'
                          ? '#ef4444'
                          : item.type === 'system'
                          ? 'var(--text-dim)'
                          : '#10b981',
                    }}
                  >
                    {item.text}
                  </div>
                ))}

                {/* Input Prompt Form */}
                <form onSubmit={handleCommand} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem' }}>
                  <span style={{ color: '#10b981', fontWeight: 700 }}>$</span>
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleInputKeyDown}
                    placeholder='type "help", "matrix" or "quote"...'
                    autoFocus
                    style={{
                      background: 'transparent',
                      border: 'none',
                      outline: 'none',
                      color: '#ffffff',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.83rem',
                      width: '100%',
                    }}
                  />
                </form>
                <div ref={bottomRef} />
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
