import { motion } from 'framer-motion';
import { Phone } from 'lucide-react';
import { useLanguage } from '../context/useLanguage';
import AnimatedLogo from './AnimatedLogo';

const CURRENT_YEAR = new Date().getFullYear();

const FOOTER_DATA = {
  phoneDisplay: '+91 99873 46651',
  phoneRaw: '9987346651',
  whatsappNumber: '919987346651',
  hi: {
    panditName: 'पं. बृजेन्द्र चतुर्वेदी',
    address: '302 ए, नीलकंठ अपार्टमेंट, भायन्दर पूर्व, मुंबई - 401105',
    footerContact: 'संपर्क:',
    footerRights: 'मुंबई पूजा (Mumbai Pooja). सर्वाधिकार सुरक्षित।',
    floatingWhatsappMsg: 'नमस्ते पं. बृजेन्द्र चतुर्वेदी जी, मुझे पूजा के बारे में बात करनी है।',
    links: [
      { id: 'home', label: 'मुख्य पृष्ठ' },
      { id: 'poojas', label: 'पूजाएं' },
      { id: 'samagri', label: 'सामग्री' },
      { id: 'about', label: 'आचार्य जी' },
      { id: 'reviews', label: 'समीक्षा' },
      { id: 'guides', label: 'ज्ञान व प्रश्न' },
      { id: 'contact', label: 'संपर्क' },
    ],
  },
  mr: {
    panditName: 'पं. बृजेन्द्र चतुर्वेदी',
    address: '302 ए, नीळकंठ अपार्टमेंट, भाईंदर पूर्व, मुंबई - 401105',
    footerContact: 'संपर्क:',
    footerRights: 'मुंबई पूजा (Mumbai Pooja). सर्व हक्क राखीव.',
    floatingWhatsappMsg: 'नमस्कार पं. बृजेन्द्र चतुर्वेदी जी, मला पूजेबद्दल बोलायचे आहे.',
    links: [
      { id: 'home', label: 'मुख्य पान' },
      { id: 'poojas', label: 'पूजा' },
      { id: 'samagri', label: 'साहित्य' },
      { id: 'about', label: 'आचार्य जी' },
      { id: 'reviews', label: 'अभिप्राय' },
      { id: 'guides', label: 'माहिती व प्रश्न' },
      { id: 'contact', label: 'संपर्क' },
    ],
  },
  en: {
    panditName: 'Pt. Brijendra Chaturvedi',
    address: '302 A, Neelkanth Apt, Bhayandar East, Mumbai - 401105',
    footerContact: 'Contact:',
    footerRights: 'Mumbai Pooja. All rights reserved.',
    floatingWhatsappMsg: 'Namaste Pt. Brijendra Chaturvedi Ji, I would like to discuss a pooja booking.',
    links: [
      { id: 'home', label: 'Home' },
      { id: 'poojas', label: 'Poojas' },
      { id: 'samagri', label: 'Samagri' },
      { id: 'about', label: 'About' },
      { id: 'reviews', label: 'Reviews' },
      { id: 'guides', label: 'Guides' },
      { id: 'contact', label: 'Contact' },
    ],
  },
};

export default function Footer({ onNavigate }) {
  const { lang } = useLanguage();
  const t = FOOTER_DATA[lang];

  return (
    <>
      <footer className="bg-[#1F0804] text-amber-100/80 pt-10 pb-24 sm:pb-24 md:pb-12 border-t border-amber-500/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="cursor-pointer text-left"
            >
              <AnimatedLogo size="sm" lightText />
            </button>

            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
              {t.links.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className="text-xs sm:text-sm font-devanagari font-semibold text-amber-200/85 hover:text-amber-300 transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-5 border-t border-amber-500/20 flex flex-col sm:flex-row items-center justify-between gap-2 font-devanagari text-xs sm:text-sm text-center sm:text-left">
            <p className="text-amber-200 font-semibold">
              {t.panditName} • {t.address}
            </p>
            <p>
              {t.footerContact}{' '}
              <a href={`tel:+91${FOOTER_DATA.phoneRaw}`} className="text-amber-300 font-bold">
                {FOOTER_DATA.phoneDisplay}
              </a>{' '}
              • © {CURRENT_YEAR} {t.footerRights}
            </p>
          </div>
        </div>
      </footer>

      {/* Floating Call & Original WhatsApp Quick Action Bar */}
      <div className="fixed bottom-3 right-3 sm:bottom-5 sm:right-5 z-40 flex flex-col gap-2.5 sm:gap-3">
        <motion.a
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          href={`https://wa.me/${FOOTER_DATA.whatsappNumber}?text=${encodeURIComponent(
            t.floatingWhatsappMsg
          )}`}
          target="_blank"
          rel="noreferrer"
          aria-label="WhatsApp Pandit Ji"
          className="w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white shadow-xl flex items-center justify-center border-2 border-white/90"
        >
          <svg
            viewBox="0 0 32 32"
            className="w-6 h-6 sm:w-7 sm:h-7 fill-current"
            aria-hidden="true"
          >
            <path d="M16.004 3.2c-7.058 0-12.8 5.742-12.8 12.8 0 2.256.59 4.46 1.71 6.404L3.1 28.8l6.556-1.72a12.74 12.74 0 0 0 6.348 1.688h.006c7.056 0 12.796-5.742 12.796-12.8 0-3.42-1.332-6.634-3.75-9.052A12.716 12.716 0 0 0 16.004 3.2zm7.448 18.216c-.312.878-1.812 1.678-2.51 1.784-.644.096-1.458.136-2.352-.148-.542-.172-1.238-.402-2.128-.786-3.744-1.618-6.188-5.388-6.374-5.638-.186-.248-1.522-2.024-1.522-3.862 0-1.838.962-2.742 1.304-3.116.342-.374.746-.468.994-.468.248 0 .496.002.714.012.228.012.534-.086.836.64.312.748 1.058 2.584 1.152 2.77.094.186.156.404.032.652-.124.248-.186.404-.374.62-.186.218-.392.486-.56.652-.186.186-.38.388-.164.76.218.374.966 1.594 2.074 2.582 1.424 1.27 2.626 1.664 2.998 1.85.374.186.59.156.808-.094.218-.248.932-1.088 1.18-1.462.248-.374.496-.312.838-.186.342.124 2.174 1.026 2.548 1.212.374.186.622.28.714.436.094.156.094.902-.218 1.78z" />
          </svg>
        </motion.a>
        <motion.a
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          href={`tel:+91${FOOTER_DATA.phoneRaw}`}
          aria-label="Call Pandit Ji"
          className="w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-gradient-to-br from-orange-500 to-red-700 text-white shadow-xl flex items-center justify-center border-2 border-amber-200"
        >
          <Phone className="w-5 h-5 sm:w-6 sm:h-6" />
        </motion.a>
      </div>
    </>
  );
}
