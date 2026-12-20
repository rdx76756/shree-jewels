import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function LotusCrest({ className = 'w-10 h-10' }) {
  return (
    <svg
      viewBox="0 0 64 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M32 6C28.5 14 27 21 32 30C37 21 35.5 14 32 6Z"
        stroke="#D4B56A"
        strokeWidth="1.8"
        fill="rgba(232,213,165,0.28)"
      />
      <path
        d="M32 30C23 25 18 18 16 11C22 14 27 20 32 30Z"
        stroke="#D4B56A"
        strokeWidth="1.6"
        fill="rgba(232,213,165,0.18)"
      />
      <path
        d="M32 30C41 25 46 18 48 11C42 14 37 20 32 30Z"
        stroke="#D4B56A"
        strokeWidth="1.6"
        fill="rgba(232,213,165,0.18)"
      />
      <path
        d="M32 32C20 31 11 26 7 19C14 20 23 24 32 32Z"
        stroke="#D4B56A"
        strokeWidth="1.5"
      />
      <path
        d="M32 32C44 31 53 26 57 19C50 20 41 24 32 32Z"
        stroke="#D4B56A"
        strokeWidth="1.5"
      />
      <path d="M18 37H46" stroke="#D4B56A" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="32" cy="41" r="2" fill="#D4B56A" />
    </svg>
  );
}

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = setTimeout(() => setVisible(false), prefersReduced ? 120 : 850);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FFFCF5] text-[#34312D]"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="flex flex-col items-center text-center px-6"
          >
            <LotusCrest className="w-16 h-12 mb-3" />
            <h1 className="font-serif text-3xl sm:text-4xl tracking-[0.24em] text-[#34312D] font-semibold">
              SHREE JEWELS
            </h1>
            <p className="mt-1.5 text-[11px] uppercase tracking-[0.38em] text-[#D4B56A]">
              Timeless Elegance
            </p>
            <div className="mt-6 w-40 h-[1.5px] bg-[#E8D5A5]/40 overflow-hidden rounded-full">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ duration: 0.85, ease: 'easeInOut' }}
                className="w-full h-full bg-gradient-to-r from-transparent via-[#D4B56A] to-transparent"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
