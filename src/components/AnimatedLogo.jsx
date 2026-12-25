import { motion } from 'framer-motion';
import { useLanguage } from '../context/useLanguage';

const LOGO_TEXT = {
  hi: {
    brand: 'मुंबई पूजा',
    badge: 'वैदिक',
    subtitle: 'पं. बृजेन्द्र चतुर्वेदी • भायन्दर, मुंबई',
  },
  mr: {
    brand: 'मुंबई पूजा',
    badge: 'वैदिक',
    subtitle: 'पं. बृजेन्द्र चतुर्वेदी • भाईंदर, मुंबई',
  },
  en: {
    brand: 'Mumbai Pooja',
    badge: 'Vedic',
    subtitle: 'Pt. Brijendra Chaturvedi • Bhayandar, Mumbai',
  },
};

export default function AnimatedLogo({ size = 'md', showSubtitle = true, lightText = false }) {
  const { lang } = useLanguage();
  const logoText = LOGO_TEXT[lang];
  const dimensions = size === 'lg' ? 'w-16 h-16' : size === 'sm' ? 'w-10 h-10' : 'w-12 h-12';

  return (
    <div className="inline-flex items-center gap-3 select-none group">
      <div className={`relative ${dimensions} shrink-0 flex items-center justify-center`}>
        {/* Ambient saffron glow */}
        <motion.div
          animate={{ scale: [1, 1.16, 1], opacity: [0.45, 0.75, 0.45] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-0 rounded-full bg-gradient-to-tr from-amber-500/40 via-orange-500/35 to-yellow-300/40 blur-md"
        />

        {/* Rotating Outer Mandala Lotus Petals */}
        <motion.svg
          viewBox="0 0 100 100"
          className="absolute inset-0 w-full h-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
        >
          <defs>
            <linearGradient id="lotusGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="50%" stopColor="#EA580C" />
              <stop offset="100%" stopColor="#9A3412" />
            </linearGradient>
          </defs>
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => (
            <path
              key={angle}
              d="M50 5 C54 14, 56 20, 50 26 C44 20, 46 14, 50 5 Z"
              fill="url(#lotusGrad)"
              opacity="0.85"
              transform={`rotate(${angle} 50 50)`}
            />
          ))}
          <circle
            cx="50"
            cy="50"
            r="35"
            fill="none"
            stroke="#FBBF24"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
        </motion.svg>

        {/* Counter-Rotating Inner Ring */}
        <motion.svg
          viewBox="0 0 100 100"
          className="absolute inset-0 w-full h-full"
          animate={{ rotate: -360 }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        >
          <circle
            cx="50"
            cy="50"
            r="29"
            fill="none"
            stroke="#DC2626"
            strokeWidth="1.2"
            strokeDasharray="2 5"
            opacity="0.7"
          />
        </motion.svg>

        {/* Center Sacred Crest with Kalash/Om & Flickering Flame */}
        <motion.div
          whileHover={{ scale: 1.08 }}
          transition={{ type: 'spring', stiffness: 300, damping: 18 }}
          className="relative z-10 w-[64%] h-[64%] rounded-full bg-gradient-to-br from-[#9A3412] via-[#7C2D12] to-[#4A1010] border-2 border-amber-300 shadow-lg flex items-center justify-center overflow-hidden"
        >
          <svg viewBox="0 0 64 64" className="w-[82%] h-[82%]">
            <path
              d="M32 6 C35 12, 36 16, 32 19 C28 16, 29 12, 32 6 Z"
              fill="#FDE047"
              className="animate-flame"
            />
            <text
              x="32"
              y="47"
              textAnchor="middle"
              fill="#FEF3C7"
              fontSize="28"
              fontWeight="700"
              fontFamily="'Noto Sans Devanagari', serif"
            >
              ॐ
            </text>
          </svg>
        </motion.div>
      </div>

      {/* Brand Wordmark */}
      <div className="leading-tight">
        <div className="flex items-center gap-1.5">
          <span
            className={`font-devanagari font-extrabold tracking-tight ${
              size === 'lg' ? 'text-2xl sm:text-3xl' : 'text-lg sm:text-xl'
            } ${
              lightText
                ? 'text-amber-200'
                : 'bg-gradient-to-r from-[#7C2D12] via-[#C2410C] to-[#B45309] bg-clip-text text-transparent'
            }`}
          >
            {logoText.brand}
          </span>
          <span
            className={`hidden sm:inline-block text-[10px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded-full border ${
              lightText
                ? 'bg-amber-400/20 text-amber-200 border-amber-300/40'
                : 'bg-amber-100 text-amber-900 border-amber-300'
            }`}
          >
            {logoText.badge}
          </span>
        </div>
        {showSubtitle && (
          <p
            className={`text-[10px] sm:text-xs font-medium tracking-wide max-w-[165px] sm:max-w-none truncate ${
              lightText ? 'text-amber-100/80' : 'text-[#7C2D12]/80'
            }`}
          >
            {logoText.subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
