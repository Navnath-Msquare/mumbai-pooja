import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useLanguage } from '../context/useLanguage';

const MODAL_DATA = {
  phoneRaw: '9987346651',
  whatsappNumber: '919987346651',
  hi: {
    panditName: 'पं. बृजेन्द्र चतुर्वेदी',
    address: '302 ए, नीलकंठ अपार्टमेंट, भायन्दर पूर्व, मुंबई - 401105',
    durationLabel: 'अवधि:',
    mantraHeading: 'पवित्र वैदिक मंत्र',
    samagriHeading: 'पूजा सामग्री (Samagri)',
    copyBtn: 'सूची कॉपी करें',
    copiedBtn: 'कॉपी हो गया',
    copyHeader: 'पूजा सामग्री सूची:',
    copyContact: 'संपर्क:',
    copyAddress: 'पता:',
    samagriNote:
      'नोट: यदि आप चाहें तो संपूर्ण शुद्ध पूजा सामग्री पं. बृजेन्द्र चतुर्वेदी जी द्वारा भी उपलब्ध कराई जाती है।',
    vidhiHeading: 'पूजा विधि क्रम (Ritual Steps)',
    benefitsHeading: 'पूजा के प्रमुख लाभ (Benefits)',
    bookWhatsappBtn: 'WhatsApp पर बुक करें',
    bookWhatsappPrefix: 'नमस्ते पं. बृजेन्द्र चतुर्वेदी जी, मुझे',
    bookWhatsappSuffix: 'बुक करनी है। कृपया शुभ मुहूर्त व सामग्री की जानकारी दें।',
  },
  mr: {
    panditName: 'पं. बृजेन्द्र चतुर्वेदी',
    address: '302 ए, नीळकंठ अपार्टमेंट, भाईंदर पूर्व, मुंबई - 401105',
    durationLabel: 'कालावधी:',
    mantraHeading: 'पवित्र वैदिक मंत्र',
    samagriHeading: 'पूजा साहित्य (Samagri)',
    copyBtn: 'यादी कॉपी करा',
    copiedBtn: 'कॉपी झाले',
    copyHeader: 'पूजा साहित्य यादी:',
    copyContact: 'संपर्क:',
    copyAddress: 'पत्ता:',
    samagriNote:
      'टीप: तुम्हाला हवे असल्यास संपूर्ण शुद्ध पूजा साहित्य पं. बृजेन्द्र चतुर्वेदी जी यांच्याकडूनही उपलब्ध करून दिले जाते.',
    vidhiHeading: 'पूजा विधी क्रम (Ritual Steps)',
    benefitsHeading: 'पूजेचे प्रमुख लाभ (Benefits)',
    bookWhatsappBtn: 'WhatsApp वर बुक करा',
    bookWhatsappPrefix: 'नमस्कार पं. बृजेन्द्र चतुर्वेदी जी, मला',
    bookWhatsappSuffix: 'बुक करायची आहे. कृपया शुभ मुहूर्त व साहित्याची माहिती द्या.',
  },
  en: {
    panditName: 'Pt. Brijendra Chaturvedi',
    address: '302 A, Neelkanth Apt, Bhayandar East, Mumbai - 401105',
    durationLabel: 'Duration:',
    mantraHeading: 'Sacred Vedic Mantra',
    samagriHeading: 'Pooja Material (Samagri)',
    copyBtn: 'Copy List',
    copiedBtn: 'Copied!',
    copyHeader: 'Pooja Samagri List:',
    copyContact: 'Contact:',
    copyAddress: 'Address:',
    samagriNote:
      'Note: If preferred, complete fresh and pure Pooja Samagri can also be arranged directly by Pt. Brijendra Chaturvedi Ji.',
    vidhiHeading: 'Ritual Steps (Pooja Vidhi)',
    benefitsHeading: 'Key Spiritual Benefits',
    bookWhatsappBtn: 'Book on WhatsApp',
    bookWhatsappPrefix: 'Namaste Pt. Brijendra Chaturvedi Ji, I want to book',
    bookWhatsappSuffix: '. Please share auspicious muhurat and samagri details.',
  },
};

export default function PoojaDetailModal({ pooja, onClose }) {
  const { lang } = useLanguage();
  const t = MODAL_DATA[lang];
  const [checkedItems, setCheckedItems] = useState({});
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  if (!pooja) return null;

  const pData = pooja[lang];

  const toggleItem = (idx) => {
    setCheckedItems((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const handleCopySamagri = () => {
    const text = `${pData.title} - ${t.copyHeader}\n\n${pData.samagri
      .map((item, i) => `${i + 1}. ${item}`)
      .join('\n')}\n\n${t.copyContact} ${t.panditName} (${MODAL_DATA.phoneRaw})\n${t.copyAddress} ${t.address}`;
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.28 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-4xl bg-[#FFF9F2] rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-amber-300 max-h-[90dvh] flex flex-col"
        >
          {/* Modal Banner Header */}
          <div className="relative h-44 sm:h-56 lg:h-64 shrink-0">
            <img
              src={pooja.image}
              alt={pData.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2A0D07] via-[#2A0D07]/55 to-black/25" />

            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/55 hover:bg-black/80 text-white flex items-center justify-center border border-white/25 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="absolute bottom-4 left-5 right-5 text-white">
              {lang !== 'en' && (
                <p className="text-xs sm:text-sm font-semibold text-amber-300 uppercase tracking-wider">
                  {pooja.en.title}
                </p>
              )}
              <h3 className="font-devanagari text-2xl sm:text-3xl font-extrabold">{pData.title}</h3>
              <p className="font-devanagari text-xs sm:text-sm text-amber-100/90 mt-1">
                {pData.subtitle}
              </p>
            </div>
          </div>

          {/* Scrollable Body */}
          <div className="p-5 sm:p-8 overflow-y-auto space-y-7">
            <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm font-semibold text-[#6B1D1D] font-devanagari">
              <span className="px-3.5 py-1.5 rounded-full bg-amber-100 border border-amber-300">
                {t.durationLabel} {pData.duration}
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-amber-100 border border-amber-300">
                {pData.panditsCount}
              </span>
            </div>

            <div className="rounded-2xl bg-gradient-to-r from-[#6B1D1D] to-[#9A3412] text-amber-100 p-4 sm:p-5 shadow-inner">
              <p className="text-[11px] uppercase tracking-widest text-amber-300 font-bold mb-1 font-devanagari">
                {t.mantraHeading}
              </p>
              <p className="font-devanagari text-base sm:text-lg font-bold text-white leading-relaxed">
                {pooja.mantra}
              </p>
            </div>

            <p className="font-devanagari text-[#3F2316] leading-relaxed text-sm sm:text-base">
              {pData.description}
            </p>

            {/* Two Column Grid: Samagri Checklist & Vidhi Steps */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl p-5 border border-amber-200 shadow-sm">
                <div className="flex items-center justify-between gap-2 mb-4 pb-2 border-b border-amber-100">
                  <h4 className="font-devanagari font-extrabold text-lg text-[#4A1010]">
                    {t.samagriHeading}
                  </h4>
                  <button
                    type="button"
                    onClick={handleCopySamagri}
                    className="text-xs font-semibold px-3 py-1 rounded-lg bg-amber-100 hover:bg-amber-200 text-[#7C2D12] transition-colors cursor-pointer font-devanagari"
                  >
                    {copied ? t.copiedBtn : t.copyBtn}
                  </button>
                </div>

                <ul className="space-y-2">
                  {pData.samagri.map((item, idx) => {
                    const isChecked = !!checkedItems[idx];
                    return (
                      <li key={idx}>
                        <button
                          type="button"
                          onClick={() => toggleItem(idx)}
                          className={`w-full text-left flex items-start gap-2.5 p-2 rounded-xl transition-colors cursor-pointer ${
                            isChecked
                              ? 'bg-emerald-50 text-emerald-900 line-through opacity-75'
                              : 'hover:bg-amber-50 text-[#3B2114]'
                          }`}
                        >
                          <span
                            className={`w-4 h-4 mt-0.5 rounded border shrink-0 flex items-center justify-center text-[10px] font-bold ${
                              isChecked
                                ? 'bg-emerald-600 border-emerald-600 text-white'
                                : 'border-amber-400 bg-white'
                            }`}
                          >
                            {isChecked ? '✓' : ''}
                          </span>
                          <span className="font-devanagari text-sm">{item}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
                <p className="mt-4 text-xs font-devanagari text-[#7C2D12]/80 bg-amber-50 p-2.5 rounded-xl">
                  {t.samagriNote}
                </p>
              </div>

              <div className="space-y-6">
                <div className="bg-white rounded-2xl p-5 border border-amber-200 shadow-sm">
                  <h4 className="font-devanagari font-extrabold text-lg text-[#4A1010] mb-4 pb-2 border-b border-amber-100">
                    {t.vidhiHeading}
                  </h4>
                  <ol className="space-y-2.5">
                    {pData.vidhiSteps.map((step, i) => (
                      <li key={i} className="flex items-start gap-3 font-devanagari text-sm text-[#3B2114]">
                        <span className="w-6 h-6 rounded-full bg-orange-100 text-orange-800 font-bold text-xs flex items-center justify-center shrink-0">
                          {i + 1}
                        </span>
                        <span className="pt-0.5">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="bg-white rounded-2xl p-5 border border-amber-200 shadow-sm">
                  <h4 className="font-devanagari font-extrabold text-lg text-[#4A1010] mb-3">
                    {t.benefitsHeading}
                  </h4>
                  <ul className="space-y-2">
                    {pData.benefits.map((b, i) => (
                      <li key={i} className="flex items-start gap-2.5 font-devanagari text-sm text-[#3B2114]">
                        <span className="w-1.5 h-1.5 rounded-full bg-orange-600 shrink-0 mt-2" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Sticky Footer Actions */}
          <div className="p-4 sm:px-8 bg-white border-t border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
            <div className="font-devanagari text-xs sm:text-sm text-[#5C3A28]">
              <strong className="text-[#4A1010]">{t.panditName}</strong> • {t.address}
            </div>
            <div className="flex items-center gap-2.5 w-full sm:w-auto">
              <a
                href={`tel:+91${MODAL_DATA.phoneRaw}`}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-amber-100 hover:bg-amber-200 text-[#6B1D1D] font-bold text-sm transition-colors"
              >
                <span>{MODAL_DATA.phoneRaw}</span>
              </a>
              <a
                href={`https://wa.me/${MODAL_DATA.whatsappNumber}?text=${encodeURIComponent(
                  `${t.bookWhatsappPrefix} "${pData.title}" ${t.bookWhatsappSuffix}`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 sm:flex-initial inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md transition-all font-devanagari"
              >
                <span>{t.bookWhatsappBtn}</span>
              </a>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
