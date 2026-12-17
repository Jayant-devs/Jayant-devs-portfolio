import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal as TerminalIcon, X, Minus, Sparkles, Cpu } from 'lucide-react';
import { TERMINAL_COMMANDS } from '../data/terminalCommands';

export default function TerminalWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    { type: 'system', text: 'Jayant Chopra — Embedded Systems Lab CLI [v3.0.0]' },
    { type: 'system', text: 'Type "help", "solve", "hardware", "scope" or "projects" to begin. Press Ctrl + ` to toggle.' },
  ]);
  const [commandHistory, setCommandHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const bottomRef = useRef(null);

  // Global Keyboard Shortcut: Ctrl + ` or Cmd + `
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

  // Auto scroll to bottom
  useEffect(() => {
    if (isOpen && !isMinimized) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [history, isOpen, isMinimized]);

  const handleCommand = (cmdText) => {
    const trimmed = cmdText.trim();
    if (!trimmed) return;

    setCommandHistory((prev) => [...prev, trimmed]);
    setHistoryIndex(-1);

    // Normalize: collapse multiple spaces, trim — so "sudo  make  coffee" still resolves
    const lowerCmd = trimmed.toLowerCase().replace(/\s+/g, ' ');

    // Clear command
    if (lowerCmd === 'clear') {
      setHistory([]);
      return;
    }

    if (lowerCmd === 'exit') {
      setIsOpen(false);
      return;
    }

    const output = TERMINAL_COMMANDS[lowerCmd];

    setHistory((prev) => [
      ...prev,
      { type: 'user', text: `$ ${trimmed}` },
      {
        type: 'response',
        text: output || `Command not found: "${trimmed}". Type "help" for a list of available engineering commands.`,
      },
    ]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleCommand(input);
    setInput('');
  };

  const handleKeyDownInput = (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length === 0) return;
      const nextIdx = historyIndex === -1 ? commandHistory.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(nextIdx);
      setInput(commandHistory[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex === -1) return;
      const nextIdx = historyIndex + 1;
      if (nextIdx >= commandHistory.length) {
        setHistoryIndex(-1);
        setInput('');
      } else {
        setHistoryIndex(nextIdx);
        setInput(commandHistory[nextIdx]);
      }
    }
  };

  return (
    <>
      {/* Floating Toggle Button (bottom-right) */}
      <div
        style={{
          position: 'fixed',
          bottom: '1.5rem',
          right: '1.5rem',
          zIndex: 90,
        }}
      >
        <button
          onClick={() => {
            setIsOpen(!isOpen);
            setIsMinimized(false);
          }}
          className="terminal-toggle-btn"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.6rem',
            padding: '0.65rem 1.15rem',
            borderRadius: 'var(--radius-full)',
            background: '#09121f',
            border: '1px solid rgba(16, 185, 129, 0.4)',
            color: '#a7f3d0',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.84rem',
            fontWeight: 700,
            boxShadow: '0 8px 30px rgba(0, 0, 0, 0.7), 0 0 15px rgba(16, 185, 129, 0.3)',
            cursor: 'pointer',
            transition: 'all 0.2s',
          }}
          aria-label="Toggle Engineering Terminal"
        >
          <TerminalIcon size={16} color="var(--accent-pcb)" />
          <span>Lab CLI</span>
          <span
            className="terminal-shortcut"
            style={{
              padding: '0.1rem 0.4rem',
              borderRadius: 'var(--radius-sm)',
              background: '#04080e',
              fontSize: '0.7rem',
              color: 'var(--text-dim)',
            }}
          >
            Ctrl+`
          </span>
        </button>
      </div>

      {/* Interactive Modal / Popout Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="terminal-widget-window"
            style={{
              position: 'fixed',
              bottom: '5rem',
              right: '1.5rem',
              width: 'min(620px, calc(100vw - 3rem))',
              height: isMinimized ? '44px' : '440px',
              zIndex: 95,
              borderRadius: 'var(--radius-md)',
              background: '#060a10',
              border: '1px solid rgba(16, 185, 129, 0.35)',
              boxShadow: '0 20px 50px -10px rgba(0, 0, 0, 0.9), 0 0 25px rgba(16, 185, 129, 0.2)',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              fontFamily: 'var(--font-mono)',
            }}
          >
            {/* Terminal Window Header */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.65rem 1rem',
                background: '#09101a',
                borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <TerminalIcon size={15} color="var(--accent-pcb)" />
                <span style={{ fontSize: '0.78rem', color: '#cbd5e1', fontWeight: 600 }}>
                  jayant@embedded-lab:~
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <button
                  onClick={() => setIsMinimized(!isMinimized)}
                  style={{
                    color: 'var(--text-muted)',
                    padding: '2px',
                    borderRadius: '2px',
                    display: 'flex',
                    cursor: 'pointer',
                  }}
                  aria-label="Minimize terminal"
                >
                  <Minus size={14} />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  style={{
                    color: 'var(--text-muted)',
                    padding: '2px',
                    borderRadius: '2px',
                    display: 'flex',
                    cursor: 'pointer',
                  }}
                  aria-label="Close terminal"
                >
                  <X size={14} />
                </button>
              </div>
            </div>

            {/* Terminal Content Body */}
            {!isMinimized && (
              <>
                <div
                  style={{
                    flex: 1,
                    overflowY: 'auto',
                    padding: '1rem',
                    fontSize: '0.82rem',
                    lineHeight: 1.6,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.6rem',
                  }}
                >
                  {history.map((item, idx) => (
                    <div key={idx}>
                      {item.type === 'user' && (
                        <div style={{ color: 'var(--accent-cyan)', fontWeight: 700 }}>
                          {item.text}
                        </div>
                      )}
                      {item.type === 'system' && (
                        <div style={{ color: 'var(--accent-pcb)' }}>
                          {item.text}
                        </div>
                      )}
                      {item.type === 'response' && (
                        <pre
                          style={{
                            color: '#cbd5e1',
                            whiteSpace: 'pre-wrap',
                            fontFamily: 'inherit',
                            fontSize: '0.8rem',
                          }}
                        >
                          {item.text}
                        </pre>
                      )}
                    </div>
                  ))}
                  <div ref={bottomRef} />
                </div>

                {/* Input Line Form */}
                <form
                  onSubmit={handleSubmit}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: '0.6rem 1rem',
                    background: '#080d15',
                    borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                  }}
                >
                  <span style={{ color: 'var(--accent-pcb)', marginRight: '0.5rem', fontWeight: 700 }}>
                    $
                  </span>
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDownInput}
                    placeholder="Type a command (e.g. 'hardware', 'scope', 'help')..."
                    autoFocus
                    style={{
                      flex: 1,
                      background: 'none',
                      border: 'none',
                      outline: 'none',
                      color: '#ffffff',
                      fontFamily: 'inherit',
                      fontSize: '0.84rem',
                    }}
                  />
                </form>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
