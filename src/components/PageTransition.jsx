import React from 'react';
import { motion } from 'framer-motion';

/**
 * PageTransition — wraps each page with a simple opacity fade.
 * 250ms in, instant out (AnimatePresence handles exit in App.jsx).
 */
export default function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22, ease: 'easeInOut' }}
    >
      {children}
    </motion.div>
  );
}
