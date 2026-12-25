import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/useLanguage';

const CATALOG_TEXT = {
  whatsappNumber: '919987346651',
  hi: {
    badge: 'संपूर्ण वैदिक पूजा एवं अनुष्ठान सूची',
    headingStart: 'सभी प्रकार की ',
    headingHighlight: 'वैदिक पूजा व सामग्री',
    subheading:
      'प्रत्येक पूजा की विस्तृत विधि, मंत्र, आध्यात्मिक लाभ एवं संपूर्ण पूजा सामग्री (Samagri List) देखने के लिए कार्ड पर क्लिक करें।',
    searchPlaceholder: 'पूजा या सामग्री खोजें (जैसे: रुद्राभिषेक, वास्तु, विवाह)...',
    emptyMessage: 'क्षमा करें, आपके खोज शब्द से कोई पूजा नहीं मिली।',
    resetBtn: 'सभी पूजाएं देखें',
    samagriBadgeSuffix: '+ सामग्री शामिल',
    samagriBtn: 'सामग्री व विधि',
    bookBtn: 'बुक करें',
    bookWhatsappPrefix: 'नमस्ते पं. बृजेन्द्र चतुर्वेदी जी, मुझे',
    bookWhatsappSuffix: 'की बुकिंग और सामग्री के बारे में जानकारी चाहिए।',
  },
  mr: {
    badge: 'संपूर्ण वैदिक पूजा आणि अनुष्ठान यादी',
    headingStart: 'सर्व प्रकारच्या ',
    headingHighlight: 'वैदिक पूजा व साहित्य',
    subheading:
      'प्रत्येक पूजेची सविस्तर विधी, मंत्र, आध्यात्मिक लाभ आणि संपूर्ण पूजा साहित्याची यादी (Samagri List) पाहण्यासाठी कार्डवर क्लिक करा.',
    searchPlaceholder: 'पूजा किंवा साहित्य शोधा (उदा. रुद्राभिषेक, वास्तू, विवाह)...',
    emptyMessage: 'क्षमस्व, तुमच्या शोध शब्दाशी जुळणारी कोणतीही पूजा सापडली नाही.',
    resetBtn: 'सर्व पूजा पहा',
    samagriBadgeSuffix: '+ साहित्य समाविष्ट',
    samagriBtn: 'साहित्य व विधी',
    bookBtn: 'बुक करा',
    bookWhatsappPrefix: 'नमस्कार पं. बृजेन्द्र चतुर्वेदी जी, मला',
    bookWhatsappSuffix: 'च्या बुकिंग आणि साहित्याबद्दल माहिती हवी आहे.',
  },
  en: {
    badge: 'Complete Vedic Pooja & Anushthan Directory',
    headingStart: 'All ',
    headingHighlight: 'Vedic Poojas & Samagri Lists',
    subheading:
      'Click any pooja card to view its sacred mantra, step-by-step vidhi, spiritual benefits, and complete Pooja Material (Samagri) checklist.',
    searchPlaceholder: 'Search pooja or material (e.g. Rudrabhishek, Vastu, Vivah)...',
    emptyMessage: 'Sorry, no pooja matched your search query.',
    resetBtn: 'Show All Poojas',
    samagriBadgeSuffix: '+ Items Listed',
    samagriBtn: 'Samagri & Vidhi',
    bookBtn: 'Book Now',
    bookWhatsappPrefix: 'Namaste Pt. Brijendra Chaturvedi Ji, I would like details and booking for',
    bookWhatsappSuffix: '.',
  },
};

const POOJA_CATEGORIES = [
  { id: 'all', labels: { hi: 'सभी पूजाएं', mr: 'सर्व पूजा', en: 'All Poojas' } },
  { id: 'graha-shanti', labels: { hi: 'दोष निवारण व शांति', mr: 'दोष निवारण व शांती', en: 'Shanti & Dosh Nivaran' } },
  { id: 'griha-vastu', labels: { hi: 'गृह व वास्तु', mr: 'गृह व वास्तू', en: 'Vastu & Home' } },
  { id: 'katha-yagna', labels: { hi: 'कथा व महायज्ञ', mr: 'कथा व महायज्ञ', en: 'Katha & Yagna' } },
  { id: 'sanskar', labels: { hi: 'शुभ संस्कार', mr: 'शुभ संस्कार', en: 'Vedic Sanskar' } },
];


export default function PoojaCatalog({ poojas, onSelectPooja }) {
  const { lang } = useLanguage();
  const t = CATALOG_TEXT[lang];
  const [activeCategory, setActiveCategory] = useState('all');
  const [query, setQuery] = useState('');

  const filteredPoojas = useMemo(() => {
    return poojas.filter((pooja) => {
      const matchesCat = activeCategory === 'all' || pooja.category === activeCategory;
      const q = query.trim().toLowerCase();
      if (!q) return matchesCat;

      const searchable = [
        pooja.hi.title,
        pooja.mr.title,
        pooja.en.title,
        pooja[lang].subtitle,
        pooja[lang].description,
        ...pooja[lang].samagri,
      ];
      return matchesCat && searchable.some((val) => val.toLowerCase().includes(q));
    });
  }, [poojas, activeCategory, query, lang]);

  return (
    <section id="poojas" className="py-16 sm:py-24 sacred-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-xs font-bold uppercase tracking-wider mb-3 font-devanagari">
            {t.badge}
          </span>
          <h2 className="font-devanagari text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#4A1010] leading-tight">
            {t.headingStart}
            <span className="text-[#C2410C]">{t.headingHighlight}</span>
          </h2>
          <p className="mt-3 text-[#5C3A28] font-devanagari text-base sm:text-lg">{t.subheading}</p>
        </motion.div>

        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-10">
          <div className="flex flex-wrap gap-2">
            {POOJA_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`relative px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold font-devanagari transition-colors cursor-pointer ${
                    isActive
                      ? 'text-white'
                      : 'text-[#6B1D1D] bg-white border border-amber-200 hover:bg-amber-50'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeCategoryPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#EA580C] to-[#9A3412] shadow-md"
                    />
                  )}
                  <span className="relative z-10">{cat.labels[lang]}</span>
                </button>
              );
            })}
          </div>

          <div className="w-full lg:w-80">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full px-4 py-2.5 rounded-full bg-white border border-amber-300 text-sm font-devanagari text-[#2A1810] placeholder:text-amber-800/50 focus:outline-none focus:ring-2 focus:ring-orange-500 shadow-sm"
            />
          </div>
        </div>

        {filteredPoojas.length === 0 ? (
          <div className="text-center py-14 bg-white/80 rounded-3xl border border-amber-200">
            <p className="font-devanagari text-lg text-[#6B1D1D] font-semibold">{t.emptyMessage}</p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                setQuery('');
              }}
              className="mt-4 px-5 py-2 rounded-full bg-orange-600 text-white text-sm font-semibold cursor-pointer"
            >
              {t.resetBtn}
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredPoojas.map((pooja, index) => {
              const pData = pooja[lang];
              return (
                <motion.article
                  key={pooja.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.45, delay: (index % 3) * 0.08 }}
                  whileHover={{ y: -6 }}
                  className="group bg-white hover:bg-gradient-to-br hover:from-[#FFF5E4] hover:via-[#FFF8EE] hover:to-[#FDE7C6] rounded-3xl overflow-hidden border border-amber-200/90 hover:border-orange-500 shadow-md hover:shadow-2xl hover:shadow-orange-600/20 transition-all duration-300 flex flex-col"
                >
                  <div
                    onClick={() => onSelectPooja(pooja)}
                    className="relative h-48 sm:h-52 lg:h-56 overflow-hidden cursor-pointer bg-[#3A120A]"
                  >
                    <img
                      src={pooja.image}
                      alt={pData.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#240905]/90 via-transparent to-black/20" />

                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-400/95 text-[#3A1008] shadow font-devanagari">
                        {pData.samagri.length}
                        {t.samagriBadgeSuffix}
                      </span>
                    </div>

                    <div className="absolute bottom-3 left-4 right-4 text-white">
                      {lang !== 'en' && (
                        <p className="text-xs font-medium text-amber-300 tracking-wide">
                          {pooja.en.title}
                        </p>
                      )}
                      <h3 className="font-devanagari text-xl font-extrabold leading-snug">
                        {pData.title}
                      </h3>
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-3">
                      <p className="text-xs font-devanagari text-[#9A3412] font-semibold bg-amber-50 group-hover:bg-white/90 border border-amber-200/80 group-hover:border-orange-300 rounded-xl px-3 py-2 line-clamp-2 transition-colors">
                        {pooja.mantra}
                      </p>
                      <p className="text-sm font-devanagari text-[#4A2E20] leading-relaxed line-clamp-3">
                        {pData.description}
                      </p>

                      <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-[#7C2D12] font-medium font-devanagari">
                        <span>{pData.duration}</span>
                        <span className="text-amber-400">•</span>
                        <span>{pData.panditsCount}</span>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-amber-100 group-hover:border-orange-200/80 flex items-center gap-2.5 transition-colors">
                      <button
                        type="button"
                        onClick={() => onSelectPooja(pooja)}
                        className="flex-1 inline-flex items-center justify-center py-2.5 px-3 rounded-xl bg-amber-100 group-hover:bg-amber-200/90 hover:bg-amber-300 text-[#6B1D1D] font-devanagari font-bold text-xs sm:text-sm transition-colors cursor-pointer"
                      >
                        <span>{t.samagriBtn}</span>
                      </button>
                      <a
                        href={`https://wa.me/${CATALOG_TEXT.whatsappNumber}?text=${encodeURIComponent(
                          `${t.bookWhatsappPrefix} "${pData.title}" ${t.bookWhatsappSuffix}`
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#EA580C] to-[#9A3412] hover:from-[#C2410C] hover:to-[#7C2D12] text-white font-devanagari font-bold text-xs sm:text-sm shadow-sm transition-all"
                      >
                        <span>{t.bookBtn}</span>
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
