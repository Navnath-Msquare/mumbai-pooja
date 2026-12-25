import { motion, useScroll, useTransform } from 'framer-motion';
import { useLanguage } from '../context/useLanguage';
import AnimatedLogo from './AnimatedLogo';

const HERO_DATA = {
  phoneDisplay: '+91 99873 46651',
  phoneRaw: '9987346651',
  hi: {
    panditName: 'पं. बृजेन्द्र चतुर्वेदी',
    address: '302 ए, नीलकंठ अपार्टमेंट, भायन्दर पूर्व, मुंबई - 401105',
    badge: 'त्र्यंबकेश्वर एवं काशी परंपरा अनुसार संपूर्ण वैदिक पूजा सेवा',
    headingStart: 'श्री गणेश से रुद्राभिषेक तक — ',
    headingHighlight: 'हर वैदिक अनुष्ठान पूर्ण श्रद्धा व विधि से',
    descriptionPrefix: 'द्वारा',
    descriptionBody:
      'श्रीगणेश पूजा, श्री सत्यनारायण पूजा, रुद्राभिषेक, महामृत्युंजय अनुष्ठान, वास्तु पूजा, गृहप्रवेश, नवचण्डी-शतचण्डी, कालसर्प दोष, गृहशांति, श्रीमद्भागवत कथा, रामचरितमानस अखंड पारायण, विवाह व जनेऊ संस्कार हेतु संपर्क करें।',
    cardHeading: 'लोकप्रिय वैदिक पूजाएं (सामग्री व विधि जानने हेतु क्लिक करें)',
  },
  mr: {
    panditName: 'पं. बृजेन्द्र चतुर्वेदी',
    address: '302 ए, नीळकंठ अपार्टमेंट, भाईंदर पूर्व, मुंबई - 401105',
    badge: 'त्र्यंबकेश्वर आणि काशी परंपरेनुसार संपूर्ण वैदिक पूजा सेवा',
    headingStart: 'श्री गणेशापासून रुद्राभिषेकापर्यंत — ',
    headingHighlight: 'प्रत्येक वैदिक अनुष्ठान पूर्ण श्रद्धेने व शास्त्रीय विधीने',
    descriptionPrefix: 'यांच्याद्वारे',
    descriptionBody:
      'श्रीगणेश पूजा, श्री सत्यनारायण पूजा, रुद्राभिषेक, महामृत्युंजय अनुष्ठान, वास्तू पूजा, गृहप्रवेश, नवचण्डी-शतचण्डी, कालसर्प दोष, गृहशांती, श्रीमद्भागवत कथा, रामचरितमानस अखंड पारायण, विवाह व मुंज (जनेऊ) संस्कारासाठी संपर्क साधा.',
    cardHeading: 'लोकप्रिय वैदिक पूजा (साहित्य व विधी पाहण्यासाठी क्लिक करा)',
  },
  en: {
    panditName: 'Pt. Brijendra Chaturvedi',
    address: '302 A, Neelkanth Apt, Bhayandar East, Mumbai - 401105',
    badge: 'Authentic Trimbakeshwar & Kashi Parampara Vedic Pooja Services',
    headingStart: 'From Shri Ganesh to Rudrabhishek — ',
    headingHighlight: 'Every Vedic Ritual Performed with Pure Devotion',
    descriptionPrefix: 'Led by',
    descriptionBody:
      'Contact for Shri Ganesh Puja, Shri Satyanarayan Puja, Rudrabhishek, Mahamrityunjay Anushthan, Vastu Puja, Griha Pravesh, Navchandi-Shatchandi, Kaal Sarp Dosh, Griha Shanti, Shrimad Bhagwat Katha, Ramcharitmanas Akhand Parayan, Vivah & Janeu Sanskar.',
    cardHeading: 'Popular Vedic Poojas (Click to view Samagri & Vidhi)',
  },
};

export default function HeroSection({ poojas, onSelectPooja }) {
  const { lang } = useLanguage();
  const t = HERO_DATA[lang];
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 600], [0, 120]);
  const contentOpacity = useTransform(scrollY, [0, 450], [1, 0.85]);

  return (
    <section id="home" className="relative overflow-hidden bg-[#240B06] text-white">
      {/* Parallax Sacred Background Image */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 z-0">
        <img
          src="/images/hero-puja.jpg"
          alt="Vedic Puja Altar with Kalash and Diya"
          className="w-full h-full object-cover object-center opacity-55 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#2A0D07]/85 via-[#4A1010]/70 to-[#1F0804]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1F0804]/95 via-[#2E0E08]/75 to-transparent" />
      </motion.div>

      {/* Ambient Rotating Sacred Mandala Watermark */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute -right-32 -top-24 w-[480px] h-[480px] opacity-15 z-0"
      >
        <svg viewBox="0 0 200 200" className="w-full h-full text-amber-300">
          <circle cx="100" cy="100" r="92" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
          <circle cx="100" cy="100" r="74" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="100" cy="100" r="52" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 4" />
          {Array.from({ length: 16 }).map((_, idx) => (
            <path
              key={idx}
              d="M100 10 L108 32 L100 44 L92 32 Z"
              fill="currentColor"
              opacity="0.6"
              transform={`rotate(${idx * 22.5} 100 100)`}
            />
          ))}
        </svg>
      </motion.div>

      {/* Main Hero Content */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-16 lg:pb-20"
      >
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="inline-flex items-center px-4 py-1.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-200 text-xs sm:text-sm font-medium backdrop-blur-sm"
            >
              <span className="font-devanagari">{t.badge}</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08 }}
            >
              <h1 className="font-devanagari text-2xl sm:text-4xl lg:text-[2.85rem] xl:text-[3.3rem] font-extrabold leading-[1.24] tracking-tight text-amber-50">
                {t.headingStart}
                <span className="bg-gradient-to-r from-amber-300 via-yellow-200 to-orange-300 bg-clip-text text-transparent">
                  {t.headingHighlight}
                </span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16 }}
              className="text-amber-100/90 text-base sm:text-lg leading-relaxed font-devanagari max-w-2xl"
            >
              {lang === 'en' ? `${t.descriptionPrefix} ` : ''}
              <strong className="text-amber-300">{t.panditName}</strong> ({t.address})
              {lang !== 'en' ? ` ${t.descriptionPrefix} ` : ' — '}
              {t.descriptionBody}
            </motion.p>
          </div>

          {/* Right Sacred Feature Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.15 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-3xl bg-gradient-to-b from-[#4A1410]/90 to-[#240905]/95 border border-amber-400/35 p-4 sm:p-6 shadow-2xl backdrop-blur-md">
              <div className="flex items-center justify-between border-b border-amber-400/20 pb-4 mb-4">
                <AnimatedLogo size="lg" lightText />
              </div>

              <p className="text-xs uppercase tracking-widest text-amber-300 font-semibold mb-3 font-devanagari">
                {t.cardHeading}
              </p>

              <div className="flex flex-wrap gap-2 mb-5">
                {poojas.map((pooja) => (
                  <button
                    key={pooja.id}
                    type="button"
                    onClick={() => onSelectPooja(pooja)}
                    className="text-xs font-devanagari px-3 py-1.5 rounded-full bg-amber-500/15 hover:bg-amber-500/35 border border-amber-300/30 text-amber-100 transition-all hover:scale-105 cursor-pointer"
                  >
                    {pooja[lang].title}
                  </button>
                ))}
              </div>

              <div className="rounded-2xl bg-black/30 border border-amber-400/20 p-4 flex items-center gap-4">
                <img
                  src="/images/pandit-ji.jpg"
                  alt={t.panditName}
                  className="w-16 h-16 rounded-2xl object-cover border-2 border-amber-400/60 shrink-0"
                />
                <div className="min-w-0">
                  <p className="font-devanagari font-bold text-amber-200 text-base">
                    {t.panditName}
                  </p>
                  <p className="text-xs text-amber-100/80 font-devanagari line-clamp-2 sm:truncate">
                    {t.address}
                  </p>
                  <a
                    href={`tel:+91${HERO_DATA.phoneRaw}`}
                    className="inline-block mt-1 text-sm font-bold text-amber-300 hover:text-amber-200"
                  >
                    {HERO_DATA.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scrolling Auspicious Pooja Marquee Strip */}
      <div className="relative z-10 bg-gradient-to-r from-amber-600 via-orange-600 to-amber-600 border-y border-amber-300/50 py-2.5 overflow-hidden">
        <div className="animate-marquee flex items-center gap-8 text-amber-50 font-devanagari font-semibold text-sm whitespace-nowrap">
          {[...poojas, ...poojas].map((item, idx) => (
            <span key={`${item.id}-${idx}`} className="inline-flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-200 shrink-0" />
              <span>{item[lang].title}</span>
              {lang !== 'en' && (
                <span className="text-amber-200/80 text-xs">({item.en.title})</span>
              )}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
