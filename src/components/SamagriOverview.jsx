import { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/useLanguage';

const SAMAGRI_DATA = {
  phoneRaw: '9987346651',
  whatsappNumber: '919987346651',
  hi: {
    panditName: 'पं. बृजेन्द्र चतुर्वेदी',
    address: '302 ए, नीलकंठ अपार्टमेंट, भायन्दर पूर्व, मुंबई - 401105',
    badge: 'संपूर्ण पूजा सामग्री निर्देशिका',
    headingStart: 'अपनी पूजा चुनें व ',
    headingHighlight: 'संपूर्ण सामग्री सूची',
    headingEnd: ' देखें',
    subheading:
      'पूजा की तैयारी के लिए सभी आवश्यक सामग्री पहले से जांचें, कॉपी करें या संपूर्ण सामग्री सहित पंडित जी को बुक करें।',
    panelSuffix: 'सामग्री व विधि',
    copyBtn: 'सामग्री कॉपी करें',
    copiedBtn: 'सूची कॉपी हुई!',
    copyHeader: 'पूजा सामग्री सूची:',
    copyContact: 'संपर्क:',
    copyAddress: 'पता:',
    itemsHeadingPrefix: 'आवश्यक पूजा सामग्री (',
    itemsHeadingSuffix: ' मुख्य वस्तुएं)',
    readMoreBtn: 'पूरी विधि और लाभ पढ़ें →',
    bookWithSamagriBtn: 'सामग्री सहित पूजा बुक करें',
    whatsappPrefix: 'नमस्ते पं. बृजेन्द्र चतुर्वेदी जी, मुझे',
    whatsappSuffix: 'सम्पूर्ण सामग्री सहित बुक करनी है।',
  },
  mr: {
    panditName: 'पं. बृजेन्द्र चतुर्वेदी',
    address: '302 ए, नीळकंठ अपार्टमेंट, भाईंदर पूर्व, मुंबई - 401105',
    badge: 'संपूर्ण पूजा साहित्य मार्गदर्शिका',
    headingStart: 'तुमची पूजा निवडा व ',
    headingHighlight: 'संपूर्ण साहित्य यादी',
    headingEnd: ' पहा',
    subheading:
      'पूजेच्या तयारीसाठी सर्व आवश्यक साहित्य आधीच तपासा, कॉपी करा किंवा संपूर्ण साहित्यासह गुरुजींना बुक करा.',
    panelSuffix: 'साहित्य व विधी',
    copyBtn: 'साहित्य कॉपी करा',
    copiedBtn: 'यादी कॉपी झाली!',
    copyHeader: 'पूजा साहित्य यादी:',
    copyContact: 'संपर्क:',
    copyAddress: 'पत्ता:',
    itemsHeadingPrefix: 'आवश्यक पूजा साहित्य (',
    itemsHeadingSuffix: ' मुख्य वस्तू)',
    readMoreBtn: 'संपूर्ण विधी व लाभ वाचा →',
    bookWithSamagriBtn: 'साहित्यासह पूजा बुक करा',
    whatsappPrefix: 'नमस्कार पं. बृजेन्द्र चतुर्वेदी जी, मला',
    whatsappSuffix: 'संपूर्ण साहित्यासह बुक करायची आहे.',
  },
  en: {
    panditName: 'Pt. Brijendra Chaturvedi',
    address: '302 A, Neelkanth Apt, Bhayandar East, Mumbai - 401105',
    badge: 'Complete Pooja Material Guide',
    headingStart: 'Select Your Pooja & View ',
    headingHighlight: 'Complete Samagri Checklist',
    headingEnd: '',
    subheading:
      'Review every required ritual item in advance, copy the checklist, or book Pandit Ji with complete samagri arranged for you.',
    panelSuffix: 'Samagri & Vidhi',
    copyBtn: 'Copy Samagri',
    copiedBtn: 'Checklist Copied!',
    copyHeader: 'Pooja Samagri List:',
    copyContact: 'Contact:',
    copyAddress: 'Address:',
    itemsHeadingPrefix: 'Required Pooja Materials (',
    itemsHeadingSuffix: ' Key Items)',
    readMoreBtn: 'Read full Vidhi & Benefits →',
    bookWithSamagriBtn: 'Book with Samagri',
    whatsappPrefix: 'Namaste Pt. Brijendra Chaturvedi Ji, I want to book',
    whatsappSuffix: 'with complete samagri arranged.',
  },
};

export default function SamagriOverview({ poojas, onSelectPooja }) {
  const { lang } = useLanguage();
  const t = SAMAGRI_DATA[lang];
  const [selectedId, setSelectedId] = useState(poojas[0].id);
  const [copiedId, setCopiedId] = useState(null);

  const activePooja = poojas.find((p) => p.id === selectedId) || poojas[0];
  const pData = activePooja[lang];

  const handleCopy = () => {
    const content = `${pData.title} - ${t.copyHeader}\n\n${pData.samagri
      .map((s, i) => `${i + 1}. ${s}`)
      .join('\n')}\n\n${t.copyContact} ${t.panditName} (${SAMAGRI_DATA.phoneRaw})\n${t.copyAddress} ${t.address}`;
    navigator.clipboard?.writeText(content);
    setCopiedId(activePooja.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section
      id="samagri-guide"
      className="py-16 sm:py-24 bg-[#240B06] text-amber-50 relative overflow-hidden"
    >
      <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-orange-600/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-amber-500/15 blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-bold uppercase tracking-wider mb-3 font-devanagari">
            {t.badge}
          </span>
          <h2 className="font-devanagari text-3xl sm:text-4xl font-extrabold text-amber-50">
            {t.headingStart}
            <span className="text-amber-300">{t.headingHighlight}</span>
            {t.headingEnd}
          </h2>
          <p className="mt-3 text-amber-100/80 font-devanagari text-sm sm:text-base">{t.subheading}</p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 bg-white/5 border border-amber-400/20 rounded-3xl p-2.5 sm:p-4 backdrop-blur-md max-h-[260px] sm:max-h-[320px] lg:max-h-[520px] overflow-y-auto space-y-1.5">
            {poojas.map((pooja) => {
              const active = pooja.id === activePooja.id;
              return (
                <button
                  key={pooja.id}
                  type="button"
                  onClick={() => setSelectedId(pooja.id)}
                  className={`w-full text-left px-4 py-3 rounded-2xl flex items-center justify-between gap-3 transition-all cursor-pointer ${
                    active
                      ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg'
                      : 'hover:bg-white/10 text-amber-100/90'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="font-devanagari font-bold text-sm sm:text-base truncate">
                      {pooja[lang].title}
                    </p>
                    {lang !== 'en' && (
                      <p className={`text-xs truncate ${active ? 'text-amber-100' : 'text-amber-300/70'}`}>
                        {pooja.en.title}
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          <motion.div
            key={`${activePooja.id}-${lang}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:col-span-7 bg-[#FFF9F2] text-[#2A1810] rounded-3xl p-6 sm:p-8 shadow-2xl border border-amber-300"
          >
            <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-amber-200">
              <div>
                {lang !== 'en' && (
                  <span className="text-xs font-bold uppercase tracking-wider text-orange-700">
                    {activePooja.en.title}
                  </span>
                )}
                <h3 className="font-devanagari text-2xl sm:text-3xl font-extrabold text-[#4A1010]">
                  {pData.title} — {t.panelSuffix}
                </h3>
              </div>

              <button
                type="button"
                onClick={handleCopy}
                className="px-4 py-2 rounded-full bg-amber-100 hover:bg-amber-200 text-[#6B1D1D] font-semibold text-xs sm:text-sm transition-colors cursor-pointer font-devanagari"
              >
                {copiedId === activePooja.id ? t.copiedBtn : t.copyBtn}
              </button>
            </div>

            <div className="mt-5">
              <h4 className="font-devanagari font-bold text-sm uppercase tracking-wide text-[#7C2D12] mb-3">
                {t.itemsHeadingPrefix}
                {pData.samagri.length}
                {t.itemsHeadingSuffix}
              </h4>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {pData.samagri.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2.5 bg-white border border-amber-200/80 rounded-xl px-3.5 py-2.5 text-sm font-devanagari text-[#3B2114]"
                  >
                    <span className="w-5 h-5 rounded-full bg-orange-100 text-orange-800 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-amber-200 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => onSelectPooja(activePooja)}
                className="text-sm font-devanagari font-bold text-[#C2410C] hover:text-[#7C2D12] underline underline-offset-4 cursor-pointer"
              >
                {t.readMoreBtn}
              </button>

              <a
                href={`https://wa.me/${SAMAGRI_DATA.whatsappNumber}?text=${encodeURIComponent(
                  `${t.whatsappPrefix} "${pData.title}" ${t.whatsappSuffix}`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md transition-all font-devanagari"
              >
                <span>{t.bookWithSamagriBtn}</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
