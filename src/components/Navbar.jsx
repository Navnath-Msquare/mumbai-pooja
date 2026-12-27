import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, Check } from 'lucide-react';
import AnimatedLogo from './AnimatedLogo';
import { useLanguage } from '../context/useLanguage';

const LANGUAGES = [
  { code: 'hi', label: 'हिंदी', nativeName: 'हिंदी (Hindi)' },
  { code: 'mr', label: 'मराठी', nativeName: 'मराठी (Marathi)' },
  { code: 'en', label: 'English', nativeName: 'English' },
];

const NAV_DATA = {
  phoneDisplay: '+91 99873 46651',
  phoneRaw: '9987346651',
  hi: {
    address: '302 ए, नीलकंठ अपार्टमेंट, भायन्दर पूर्व, मुंबई - 401105',
    topStripNote: 'सभी प्रकार के वैदिक अनुष्ठान हेतु संपर्क करें',
    home: 'मुख्य पृष्ठ',
    poojas: 'पूजाएं',
    samagri: 'सामग्री',
    about: 'आचार्य जी',
    reviews: 'समीक्षा',
    guides: 'ज्ञान व प्रश्न',
    contact: 'संपर्क',
  },
  mr: {
    address: '302 ए, नीळकंठ अपार्टमेंट, भाईंदर पूर्व, मुंबई - 401105',
    topStripNote: 'सर्व प्रकारच्या वैदिक अनुष्ठानासाठी संपर्क साधा',
    home: 'मुख्य पान',
    poojas: 'पूजा',
    samagri: 'साहित्य',
    about: 'आचार्य जी',
    reviews: 'अभिप्राय',
    guides: 'माहिती व प्रश्न',
    contact: 'संपर्क',
  },
  en: {
    address: '302 A, Neelkanth Apt, Bhayandar East, Mumbai - 401105',
    topStripNote: 'Contact for all types of Vedic Pooja & Anushthan',
    home: 'Home',
    poojas: 'Poojas',
    samagri: 'Samagri',
    about: 'About',
    reviews: 'Reviews',
    guides: 'Guides',
    contact: 'Contact',
  },
};

export default function Navbar({ currentPage, onNavigate }) {
  const { lang, setLang } = useLanguage();
  const t = NAV_DATA[lang];
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [hoveredPage, setHoveredPage] = useState(null);
  const dropdownRef = useRef(null);

  const navLinks = [
    { id: 'home', label: t.home },
    { id: 'poojas', label: t.poojas },
    { id: 'samagri', label: t.samagri },
    { id: 'about', label: t.about },
    { id: 'reviews', label: t.reviews },
    { id: 'guides', label: t.guides },
    { id: 'contact', label: t.contact },
  ];

  const activeLangObj = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setLangMenuOpen(false);
      }
    };
    const onEsc = (e) => {
      if (e.key === 'Escape') setLangMenuOpen(false);
    };
    document.addEventListener('mousedown', onClickOutside);
    window.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      window.removeEventListener('keydown', onEsc);
    };
  }, []);

  const handleSelectPage = (pageId) => {
    onNavigate(pageId);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50">
      {/* Top Devotional Contact Strip */}
      <div className="bg-gradient-to-r from-[#4A1010] via-[#7C2D12] to-[#4A1010] text-amber-100 text-[10px] sm:text-xs py-1.5 px-3 sm:px-4 border-b border-amber-500/30">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          <div className="min-w-0 flex-1">
            <span className="block truncate font-devanagari">{t.address}</span>
          </div>
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <a
              href={`tel:+91${NAV_DATA.phoneRaw}`}
              className="inline-flex items-center gap-1.5 font-semibold text-amber-200 hover:text-white transition-colors"
            >
              <span>{NAV_DATA.phoneDisplay}</span>
            </a>
            <span className="hidden md:inline text-amber-300/70">|</span>
            <span className="hidden md:inline text-amber-200 font-devanagari">
              {t.topStripNote}
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav
        className={`transition-all duration-300 ${
          scrolled
            ? 'bg-[#FFF9F2]/95 backdrop-blur-md shadow-lg shadow-orange-950/10 border-b border-amber-200'
            : 'bg-[#FFF9F2]/85 backdrop-blur-sm border-b border-amber-200/60'
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => handleSelectPage('home')}
            aria-label="Mumbai Pooja Home"
            className="shrink-0 text-left cursor-pointer"
          >
            <AnimatedLogo size="md" />
          </button>

          {/* Desktop Links with Sliding Hover Pill */}
          <div
            onMouseLeave={() => setHoveredPage(null)}
            className="hidden lg:flex items-center gap-0.5 bg-amber-100/50 border border-amber-200/80 rounded-full p-1"
          >
            {navLinks.map((link) => {
              const isHighlighted = (hoveredPage || currentPage) === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onMouseEnter={() => setHoveredPage(link.id)}
                  onClick={() => handleSelectPage(link.id)}
                  className={`relative lg:px-2.5 xl:px-3.5 py-1.5 rounded-full text-[11px] xl:text-sm font-semibold font-devanagari transition-colors duration-200 whitespace-nowrap cursor-pointer ${
                    isHighlighted ? 'text-white' : 'text-[#4A1010] hover:text-[#9A3412]'
                  }`}
                >
                  {isHighlighted && (
                    <motion.span
                      layoutId="navSlidingPill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#EA580C] to-[#9A3412] shadow-md shadow-orange-900/20"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </button>
              );
            })}
          </div>

          {/* Right Controls: Top-Right Language Dropdown + Mobile Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setLangMenuOpen((prev) => !prev)}
                aria-expanded={langMenuOpen}
                aria-haspopup="listbox"
                aria-label="Select Language"
                className="inline-flex items-center gap-1 px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-full bg-white border border-amber-300 hover:border-orange-500 text-[#4A1010] text-xs sm:text-sm font-bold shadow-xs hover:bg-amber-50 transition-all cursor-pointer"
              >
                <span className="font-devanagari">{activeLangObj.label}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-amber-800 transition-transform duration-200 ${
                    langMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {langMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.96 }}
                    transition={{ duration: 0.16 }}
                    role="listbox"
                    className="absolute right-0 mt-2 w-44 rounded-2xl bg-white border border-amber-200 shadow-xl py-1.5 z-50 overflow-hidden"
                  >
                    {LANGUAGES.map((item) => {
                      const selected = item.code === lang;
                      return (
                        <button
                          key={item.code}
                          type="button"
                          role="option"
                          aria-selected={selected}
                          onClick={() => {
                            setLang(item.code);
                            setLangMenuOpen(false);
                          }}
                          className={`w-full px-3.5 py-2.5 text-left flex items-center justify-between text-sm font-devanagari transition-colors cursor-pointer ${
                            selected
                              ? 'bg-amber-100/90 text-[#9A3412] font-bold'
                              : 'text-[#3B2114] hover:bg-amber-50'
                          }`}
                        >
                          <span>{item.nativeName}</span>
                          {selected && <Check className="w-4 h-4 text-orange-600 shrink-0" />}
                        </button>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-lg text-[#7C2D12] hover:bg-amber-100 transition-colors cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden overflow-hidden bg-[#FFF9F2] border-t border-amber-200"
            >
              <div className="px-4 py-4 grid grid-cols-2 gap-2">
                {navLinks.map((link) => {
                  const active = currentPage === link.id;
                  return (
                    <button
                      key={link.id}
                      type="button"
                      onClick={() => handleSelectPage(link.id)}
                      className={`px-3 py-2.5 rounded-xl font-devanagari font-semibold text-sm text-left transition-colors cursor-pointer ${
                        active
                          ? 'bg-gradient-to-r from-[#EA580C] to-[#9A3412] text-white shadow-sm'
                          : 'text-[#4A1010] bg-white border border-amber-200 hover:bg-amber-100'
                      }`}
                    >
                      {link.label}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
