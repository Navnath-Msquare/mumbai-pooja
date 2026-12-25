import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/useLanguage';

const SPLASH_TEXT = {
  hi: {
    invocation: 'ॐ श्री गणेशाय नमः',
    brand: 'मुंबई पूजा',
    panditName: 'पं. बृजेन्द्र चतुर्वेदी',
    tagline: 'वैदिक पूजा एवं अनुष्ठान सेवा',
    loadingText: 'पवित्र पूजा मंच खुल रहा है',
    enterWithMusicBtn: 'प्रवेश करें (बांसुरी संगीत सहित)',
  },
  mr: {
    invocation: 'ॐ श्री गणेशाय नमः',
    brand: 'मुंबई पूजा',
    panditName: 'पं. बृजेन्द्र चतुर्वेदी',
    tagline: 'वैदिक पूजा व अनुष्ठान सेवा',
    loadingText: 'पवित्र पूजा व्यासपीठ उघडत आहे',
    enterWithMusicBtn: 'प्रवेश करा (बासरी संगीतासह)',
  },
  en: {
    invocation: 'Om Shri Ganeshaya Namah',
    brand: 'Mumbai Pooja',
    panditName: 'Pt. Brijendra Chaturvedi',
    tagline: 'Authentic Vedic Pooja & Anushthan',
    loadingText: 'Opening Sacred Pooja Portal',
    enterWithMusicBtn: 'Enter with Devotional Flute',
  },
};

export default function SplashScreen({ onEnter }) {
  const { lang } = useLanguage();
  const t = SPLASH_TEXT[lang];
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const start = Date.now();
    const duration = 2600;
    const timer = setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct >= 100) {
        clearInterval(timer);
        setTimeout(() => onEnter(true), 260);
      }
    }, 40);

    return () => clearInterval(timer);
  }, [onEnter]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -24, scale: 1.03 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      onClick={() => onEnter(true)}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[radial-gradient(circle_at_center,_#5C170E_0%,_#2A0B06_55%,_#140402_100%)] text-amber-50 px-4 sm:px-6 overflow-hidden cursor-pointer min-h-[100dvh]"
    >
      {/* Background Rotating Grand Mandala */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute w-[320px] h-[320px] sm:w-[520px] sm:h-[520px] lg:w-[680px] lg:h-[680px] opacity-20"
      >
        <svg viewBox="0 0 240 240" className="w-full h-full text-amber-300">
          <circle cx="120" cy="120" r="112" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="5 5" />
          <circle cx="120" cy="120" r="92" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="120" cy="120" r="70" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 5" />
          {Array.from({ length: 24 }).map((_, i) => (
            <path
              key={i}
              d="M120 12 C125 26, 127 36, 120 46 C113 36, 115 26, 120 12 Z"
              fill="currentColor"
              opacity="0.55"
              transform={`rotate(${i * 15} 120 120)`}
            />
          ))}
        </svg>
      </motion.div>

      {/* Center Animated Pooja Crest */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-md w-full">
        <motion.div
          initial={{ scale: 0.65, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="relative w-36 h-36 sm:w-44 sm:h-44 flex items-center justify-center mb-6"
        >
          <motion.div
            animate={{ scale: [1, 1.18, 1], opacity: [0.45, 0.85, 0.45] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-0 rounded-full bg-gradient-to-tr from-amber-500/45 via-orange-400/40 to-yellow-200/40 blur-xl"
          />

          <motion.svg
            viewBox="0 0 120 120"
            className="absolute inset-0 w-full h-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          >
            <defs>
              <linearGradient id="splashPetal" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FDE047" />
                <stop offset="50%" stopColor="#F59E0B" />
                <stop offset="100%" stopColor="#EA580C" />
              </linearGradient>
            </defs>
            {Array.from({ length: 12 }).map((_, idx) => (
              <path
                key={idx}
                d="M60 4 C65 16, 67 24, 60 32 C53 24, 55 16, 60 4 Z"
                fill="url(#splashPetal)"
                opacity="0.9"
                transform={`rotate(${idx * 30} 60 60)`}
              />
            ))}
            <circle cx="60" cy="60" r="42" fill="none" stroke="#FBBF24" strokeWidth="1.5" strokeDasharray="3 4" />
          </motion.svg>

          <motion.svg
            viewBox="0 0 120 120"
            className="absolute inset-0 w-full h-full"
            animate={{ rotate: -360 }}
            transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
          >
            <circle cx="60" cy="60" r="35" fill="none" stroke="#FCA5A5" strokeWidth="1" strokeDasharray="2 5" opacity="0.8" />
          </motion.svg>

          <div className="relative z-10 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-br from-[#9A3412] via-[#6B1D1D] to-[#3A0A06] border-2 border-amber-300 shadow-2xl flex items-center justify-center">
            <svg viewBox="0 0 80 80" className="w-20 h-20">
              <path
                d="M40 7 C44 15, 45 20, 40 24 C35 20, 36 15, 40 7 Z"
                fill="#FDE047"
                className="animate-flame"
              />
              <text
                x="40"
                y="56"
                textAnchor="middle"
                fill="#FEF3C7"
                fontSize="34"
                fontWeight="700"
                fontFamily="'Noto Sans Devanagari', serif"
              >
                ॐ
              </text>
            </svg>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-xs sm:text-sm font-devanagari tracking-widest text-amber-300 uppercase font-semibold mb-1.5"
        >
          {t.invocation}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.3 }}
          className="font-devanagari text-3xl sm:text-5xl font-extrabold bg-gradient-to-r from-amber-200 via-yellow-100 to-orange-300 bg-clip-text text-transparent"
        >
          {t.brand}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.42 }}
          className="mt-2 font-devanagari text-sm sm:text-base text-amber-100/90"
        >
          {t.panditName} • {t.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="w-56 sm:w-64 mt-7"
        >
          <div className="h-1.5 w-full rounded-full bg-white/15 overflow-hidden">
            <div
              style={{ width: `${progress}%` }}
              className="h-full rounded-full bg-gradient-to-r from-amber-400 via-yellow-200 to-orange-500 transition-all duration-75"
            />
          </div>
          <p className="mt-2 text-[11px] font-devanagari text-amber-200/75">
            {t.loadingText} ({progress}%)
          </p>
        </motion.div>

        <motion.button
          type="button"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
          onClick={() => onEnter(true)}
          className="mt-6 px-6 py-2.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white text-xs sm:text-sm font-bold font-devanagari shadow-xl border border-amber-200/40 transition-transform hover:scale-105 cursor-pointer"
        >
          {t.enterWithMusicBtn}
        </motion.button>
      </div>
    </motion.div>
  );
}
