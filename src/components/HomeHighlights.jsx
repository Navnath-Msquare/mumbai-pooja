import { motion } from 'framer-motion';
import { useLanguage } from '../context/useLanguage';

const HOME_HIGHLIGHTS_TEXT = {
  hi: {
    featuredBadge: 'प्रमुख वैदिक अनुष्ठान',
    featuredHeadingStart: 'लोकप्रिय ',
    featuredHeadingHighlight: 'पूजा एवं सामग्री',
    featuredSub: 'प्रमुख पूजाओं की विधि व सामग्री देखें, या सभी 11 अनुष्ठानों के लिए पूजा पृष्ठ पर जाएं।',
    viewDetailsBtn: 'सामग्री व विधि',
    viewAllPoojasBtn: 'सभी 11 पूजाएं देखें →',
    exploreHeading: 'विभाग चुनें',
    cards: [
      {
        page: 'samagri',
        title: 'संपूर्ण पूजा सामग्री सूची',
        desc: 'प्रत्येक पूजा के लिए आवश्यक सामग्री चेकलिस्ट देखें व कॉपी करें।',
        cta: 'सामग्री निर्देशिका खोलें →',
      },
      {
        page: 'about',
        title: 'पं. बृजेन्द्र चतुर्वेदी परिचय',
        desc: 'काशी-त्र्यंबकेश्वर परंपरा, अनुभव व मुंबई सेवा क्षेत्रों की जानकारी।',
        cta: 'आचार्य परिचय पढ़ें →',
      },
      {
        page: 'reviews',
        title: 'भक्तों के अनुभव व समीक्षा',
        desc: 'मुंबई व भायन्दर के भक्तों की रेटिंग पढ़ें या अपना अनुभव लिखें।',
        cta: 'समीक्षा पेज देखें →',
      },
      {
        page: 'contact',
        title: 'त्वरित पूजा बुकिंग व मुहूर्त',
        desc: 'शुभ मुहूर्त परामर्श एवं WhatsApp द्वारा सीधा बुकिंग फॉर्म।',
        cta: 'अभी बुक करें →',
      },
    ],
  },
  mr: {
    featuredBadge: 'प्रमुख वैदिक अनुष्ठान',
    featuredHeadingStart: 'लोकप्रिय ',
    featuredHeadingHighlight: 'पूजा व साहित्य',
    featuredSub: 'प्रमुख पूजांची विधी व साहित्य पहा, किंवा सर्व 11 पूजांसाठी पूजा पानावर जा.',
    viewDetailsBtn: 'साहित्य व विधी',
    viewAllPoojasBtn: 'सर्व 11 पूजा पहा →',
    exploreHeading: 'विभाग निवडा',
    cards: [
      {
        page: 'samagri',
        title: 'संपूर्ण पूजा साहित्य यादी',
        desc: 'प्रत्येक पूजेसाठी लागणारे साहित्य तपासा व कॉपी करा.',
        cta: 'साहित्य मार्गदर्शिका उघडा →',
      },
      {
        page: 'about',
        title: 'पं. बृजेन्द्र चतुर्वेदी परिचय',
        desc: 'काशी-त्र्यंबकेश्वर परंपरा, अनुभव व मुंबई सेवा क्षेत्राची माहिती.',
        cta: 'आचार्य परिचय वाचा →',
      },
      {
        page: 'reviews',
        title: 'भक्तांचे अनुभव व अभिप्राय',
        desc: 'मुंबई व भाईंदरमधील भक्तांचे अभिप्राय वाचा किंवा तुमचा अभिप्राय द्या.',
        cta: 'अभिप्राय पान पहा →',
      },
      {
        page: 'contact',
        title: 'त्वरित पूजा बुकिंग व मुहूर्त',
        desc: 'शुभ मुहूर्त सल्ला व WhatsApp द्वारे थेट बुकिंग फॉर्म.',
        cta: 'आता बुक करा →',
      },
    ],
  },
  en: {
    featuredBadge: 'Featured Vedic Rituals',
    featuredHeadingStart: 'Popular ',
    featuredHeadingHighlight: 'Poojas & Samagri',
    featuredSub: 'Explore top rituals below or open the dedicated Poojas page to search all 11 ceremonies.',
    viewDetailsBtn: 'Samagri & Vidhi',
    viewAllPoojasBtn: 'View All 11 Poojas →',
    exploreHeading: 'Explore Dedicated Sections',
    cards: [
      {
        page: 'samagri',
        title: 'Complete Samagri Guide',
        desc: 'Check and copy the full material checklist for every pooja.',
        cta: 'Open Samagri Guide →',
      },
      {
        page: 'about',
        title: 'About Pt. Brijendra Chaturvedi',
        desc: 'Kashi & Trimbakeshwar Vedic lineage, experience, and Mumbai service areas.',
        cta: 'Read Acharya Profile →',
      },
      {
        page: 'reviews',
        title: 'Devotee Feedback & Reviews',
        desc: 'Read verified devotee experiences or submit your own review.',
        cta: 'Open Reviews Page →',
      },
      {
        page: 'contact',
        title: 'Instant Pooja Booking',
        desc: 'Request auspicious Muhurat consultation or book directly via WhatsApp.',
        cta: 'Book a Pooja →',
      },
    ],
  },
};

export default function HomeHighlights({ poojas, onSelectPooja, onNavigate }) {
  const { lang } = useLanguage();
  const t = HOME_HIGHLIGHTS_TEXT[lang];
  const featured = poojas.slice(0, 3);

  return (
    <section className="py-14 sm:py-20 sacred-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Top 3 Featured Poojas */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-xs font-bold uppercase tracking-wider mb-2.5 font-devanagari">
                {t.featuredBadge}
              </span>
              <h2 className="font-devanagari text-3xl sm:text-4xl font-extrabold text-[#4A1010]">
                {t.featuredHeadingStart}
                <span className="text-[#C2410C]">{t.featuredHeadingHighlight}</span>
              </h2>
              <p className="mt-2 font-devanagari text-sm sm:text-base text-[#5C3A28] max-w-2xl">
                {t.featuredSub}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('poojas')}
              className="self-start md:self-auto px-5 py-2.5 rounded-full bg-gradient-to-r from-[#EA580C] to-[#9A3412] hover:from-[#C2410C] hover:to-[#7C2D12] text-white font-devanagari font-bold text-sm shadow-md transition-all hover:scale-[1.02] cursor-pointer"
            >
              {t.viewAllPoojasBtn}
            </button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((pooja, idx) => {
              const p = pooja[lang];
              return (
                <motion.article
                  key={pooja.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  whileHover={{ y: -5 }}
                  onClick={() => onSelectPooja(pooja)}
                  className="group bg-white hover:bg-gradient-to-br hover:from-[#FFF5E4] hover:to-[#FDE7C6] rounded-3xl overflow-hidden border border-amber-200 hover:border-orange-500 shadow-md hover:shadow-2xl hover:shadow-orange-600/20 transition-all duration-300 cursor-pointer flex flex-col"
                >
                  <div className="relative h-48 overflow-hidden bg-[#3A120A]">
                    <img
                      src={pooja.image}
                      alt={p.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#240905]/90 via-transparent to-black/20" />
                    <div className="absolute bottom-3 left-4 right-4 text-white">
                      <h3 className="font-devanagari text-lg sm:text-xl font-extrabold">{p.title}</h3>
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <p className="font-devanagari text-sm text-[#4A2E20] line-clamp-2 leading-relaxed">
                      {p.subtitle}
                    </p>
                    <span className="inline-flex items-center justify-center py-2 px-4 rounded-xl bg-amber-100 group-hover:bg-amber-200 text-[#6B1D1D] font-devanagari font-bold text-xs sm:text-sm transition-colors">
                      {t.viewDetailsBtn}
                    </span>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Dedicated Pages Directory */}
        <div>
          <h3 className="font-devanagari text-xl sm:text-2xl font-extrabold text-[#4A1010] mb-6 text-center">
            {t.exploreHeading}
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {t.cards.map((card, idx) => (
              <motion.button
                key={card.page}
                type="button"
                onClick={() => onNavigate(card.page)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                whileHover={{ y: -4 }}
                className="text-left bg-white hover:bg-gradient-to-br hover:from-[#FFF5E4] hover:to-[#FDE7C6] rounded-3xl p-5 border border-amber-200 hover:border-orange-500 shadow-sm hover:shadow-xl hover:shadow-orange-600/15 transition-all duration-300 flex flex-col justify-between gap-4 cursor-pointer"
              >
                <div>
                  <h4 className="font-devanagari font-extrabold text-base sm:text-lg text-[#4A1010]">
                    {card.title}
                  </h4>
                  <p className="mt-1.5 font-devanagari text-xs sm:text-sm text-[#5C3A28] leading-relaxed">
                    {card.desc}
                  </p>
                </div>
                <span className="text-xs font-devanagari font-bold text-[#C2410C]">
                  {card.cta}
                </span>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
