import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Github } from 'lucide-react';

const PROJECT_DETAILS = {
  notesmanager: {
    snippet: `// Gemini AI Document Chat & Summarization Assistant
import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY });

export async function askGeminiStudyAssistant(documentContext: string, query: string) {
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: [
      { role: 'user', parts: [{ text: \`Document Context:\\n\${documentContext}\\n\\nQuestion: \${query}\` }] }
    ]
  });
  return response.text;
}`,
    architecture: [
      'React 19 + TypeScript + Vite Core',
      'Google Gemini AI Integration',
      'Supabase & Firebase Realtime Cloud',
      'PDF.js & KaTeX Book Flip Viewer',
    ],
  },
  opencode: {
    snippet: `# OpenCode Local AI Agent Engine
from langchain_community.llms import Ollama
from opencode_tools import ShellTool, VSCodeTool, BrowserTool

llm = Ollama(model="llama3:instruct", temperature=0.2)
tools = [ShellTool(), VSCodeTool(), BrowserTool()]

def execute_agent_task(prompt):
    agent_chain = initialize_agent(tools, llm, agent="structured-chat-zero-shot-react")
    result = agent_chain.run(input=prompt)
    return result
`,
    architecture: [
      'Custom Tool Calling Pipeline',
      'Ollama Local LLM Orchestration',
      'Shell & VS Code Automation',
      'Minecraft & Service Deployment',
    ],
  },
  jarvis: {
    snippet: `# Jarvis Voice Pipeline Core
from faster_whisper import WhisperModel
import piper, torch, sounddevice as sd

model = WhisperModel("base.en", device="cuda", compute_type="float16")

def process_voice_stream(audio_buffer):
    segments, _ = model.transcribe(audio_buffer, beam_size=5)
    text = "".join([segment.text for segment in segments])
    intent = route_semantic_intent(text)
    return execute_local_skill(intent)
`,
    architecture: ['Wake Word (Porcupine)', 'STT (faster-whisper CUDA)', 'Semantic Router', 'TTS (Piper Offline)'],
  },
  frenzi: {
    snippet: `# Frenzi Vector Cosine Recommender Engine
import numpy as np
from sklearn.metrics.pairwise import cosine_similarity

def recommend_similar_tracks(target_audio_dna, track_vector_matrix, top_n=10):
    similarities = cosine_similarity([target_audio_dna], track_vector_matrix)[0]
    top_indices = np.argsort(similarities)[::-1][:top_n]
    return top_indices, similarities[top_indices]
`,
    architecture: ['11 Acoustic Audio Features', '85,000+ Track Vector Matrix', 'Cosine Similarity Search', 'FastAPI Inference & Firebase Cache'],
  },
  walkinsalon: {
    snippet: `// walkInSalon Firestore Real-time Stream
Stream<List<QueueEntry>> getLiveSalonQueue(String salonId) {
  return _firestore
      .collection('salons')
      .doc(salonId)
      .collection('queue')
      .orderBy('timestamp', descending: false)
      .snapshots()
      .map((snapshot) => snapshot.docs.map((doc) => QueueEntry.fromDoc(doc)).toList());
}
`,
    architecture: ['Flutter Cross-Platform UI', 'Firebase Firestore Realtime DB', 'Push Notifications', 'Queue State Machine'],
  },
  placement: {
    snippet: `// Placement Dashboard Analytics Controller
exports.getPlacementMetrics = async (req, res) => {
  const stats = await Student.aggregate([
    { $match: { isPlaced: true } },
    { $group: { _id: "$department", avgPackage: { $avg: "$packageLPA" }, count: { $sum: 1 } } }
  ]);
  res.json({ success: true, stats });
};
`,
    architecture: ['Node.js & Express API', 'MongoDB Aggregation Engine', 'Chart.js Visual Dashboards', 'CSV/PDF Report Exporter'],
  },
  'car-price': {
    snippet: `# Car Price Predictor Regression Model
import pandas as pd
from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split

model = RandomForestRegressor(n_estimators=200, random_state=42)
model.fit(X_train, y_train)
score = model.score(X_val, y_val)
print(f"Optimized R2 Score: {score:.4f}")
`,
    architecture: ['Feature Extraction & Cleansing', 'Pandas & Numpy Pipeline', 'RandomForest & Ridge Regression', 'Valuation Metrics'],
  },
};

export default function ProjectModal({ project, onClose }) {
  const details = PROJECT_DETAILS[project.id] || {};

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(5, 8, 15, 0.85)',
          zIndex: 2000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1.5rem',
        }}
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
          transition={{ type: 'spring', stiffness: 350, damping: 25 }}
          onClick={(e) => e.stopPropagation()}
          className="card-solid"
          style={{
            width: 'min(90vw, 760px)',
            maxHeight: '85vh',
            borderRadius: 'var(--radius-lg)',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {/* Header */}
          <div
            style={{
              padding: '1.25rem 1.5rem',
              background: '#111827',
              borderBottom: '1px solid #243044',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--accent-blue)', fontWeight: 600 }}>
                {project.category}
              </span>
              <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#ffffff' }}>{project.title}</h3>
            </div>
            <button onClick={onClose} style={{ color: 'var(--text-dim)', padding: '0.4rem' }}>
              <X size={20} />
            </button>
          </div>

          {/* Modal Content Body */}
          <div style={{ padding: '1.5rem', overflowY: 'auto', flexGrow: 1 }}>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '1.5rem' }}>
              {project.description}
            </p>

            {/* Architecture Highlights */}
            {details.architecture && (
              <div style={{ marginBottom: '1.5rem' }}>
                <h4 style={{ fontSize: '0.88rem', fontFamily: 'var(--font-mono)', color: '#ffffff', marginBottom: '0.75rem' }}>
                  SYSTEM ARCHITECTURE & PIPELINE:
                </h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.75rem' }}>
                  {details.architecture.map((arch, i) => (
                    <div
                      key={i}
                      style={{
                        padding: '0.6rem 0.85rem',
                        borderRadius: 'var(--radius-sm)',
                        background: '#111827',
                        border: '1px solid #243044',
                        fontSize: '0.82rem',
                        color: 'var(--text-main)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                      }}
                    >
                      <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent-blue)' }} />
                      <span>{arch}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Code Snippet Box */}
            {details.snippet && (
              <div>
                <h4 style={{ fontSize: '0.88rem', fontFamily: 'var(--font-mono)', color: '#ffffff', marginBottom: '0.75rem' }}>
                  CORE CODE IMPLEMENTATION:
                </h4>
                <pre
                  style={{
                    padding: '1rem',
                    borderRadius: 'var(--radius-md)',
                    background: '#090d16',
                    border: '1px solid #243044',
                    color: '#a7f3d0',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.82rem',
                    overflowX: 'auto',
                    lineHeight: 1.5,
                  }}
                >
                  <code>{details.snippet}</code>
                </pre>
              </div>
            )}
          </div>

          {/* Footer CTAs */}
          <div
            style={{
              padding: '1rem 1.5rem',
              background: '#111827',
              borderTop: '1px solid #243044',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div className="tag-list">
              {project.tags.slice(0, 3).map((tag) => (
                <span key={tag} className="tag-item">
                  {tag}
                </span>
              ))}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary"
                  style={{ padding: '0.45rem 1rem', fontSize: '0.85rem' }}
                >
                  <span>Live App</span>
                  <ExternalLink size={14} />
                </a>
              )}
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="btn-outline"
                style={{ padding: '0.45rem 1rem', fontSize: '0.85rem' }}
              >
                <Github size={15} />
                <span>Source</span>
              </a>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
