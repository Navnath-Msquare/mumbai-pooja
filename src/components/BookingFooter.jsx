import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone } from 'lucide-react';
import { useLanguage } from '../context/useLanguage';
import AnimatedLogo from './AnimatedLogo';

const CURRENT_YEAR = new Date().getFullYear();

const BOOKING_DATA = {
  phoneDisplay: '+91 99873 46651',
  phoneRaw: '9987346651',
  whatsappNumber: '919987346651',
  hi: {
    panditName: 'पं. बृजेन्द्र चतुर्वेदी',
    address: '302 ए, नीलकंठ अपार्टमेंट, भायन्दर पूर्व, मुंबई - 401105',
    addressEn: '302 A, Neelkanth Apt, Bhayandar East, Mumbai - 401105',
    defaultArea: 'भायन्दर पूर्व, मुंबई',
    heading: 'सभी प्रकार के अनुष्ठान के लिए सम्पर्क करें',
    subheading:
      'शुभ मुहूर्त, कुंडली मिलान, गृहप्रवेश, वास्तु शांति, कालसर्प, रुद्राभिषेक या किसी भी वैदिक पूजा की बुकिंग हेतु सीधे कॉल या संदेश भेजें।',
    callLabel: 'सीधा संपर्क (Call / WhatsApp)',
    addressLabel: 'पता (Address)',
    mapsLink: 'Google Maps पर देखें',
    timingNote: 'प्रातः 6:00 बजे से रात्रि 10:00 बजे तक बुकिंग उपलब्ध',
    formBadge: 'त्वरित पूजा बुकिंग',
    formHeading: 'पूजा बुकिंग व मुहूर्त पूछताछ फॉर्म',
    nameLabel: 'आपका शुभ नाम *',
    namePlaceholder: 'जैसे: राजेश शर्मा',
    phoneLabel: 'मोबाइल नंबर *',
    phonePlaceholder: '10 अंकों का नंबर',
    poojaLabel: 'पूजा / अनुष्ठान चुनें',
    otherPoojaOption: 'अन्य वैदिक अनुष्ठान / कुंडली परामर्श',
    dateLabel: 'संभावित तिथि (वैकल्पिक)',
    areaLabel: 'मुंबई में स्थान / क्षेत्र',
    areaPlaceholder: 'भायन्दर, मीरा रोड, बोरीवली, अंधेरी...',
    samagriLabel: 'पूजा सामग्री व्यवस्था',
    samagriYes: 'हाँ (पंडित जी द्वारा सामग्री सहित)',
    samagriNo: 'नहीं (हम सामग्री स्वयं लाएंगे)',
    submitBtn: 'WhatsApp पर विवरण भेजें व बुक करें',
    whatsappMsgTitle: 'मुझे निम्नलिखित पूजा बुक करनी है:',
    whatsappFieldName: 'नाम',
    whatsappFieldPhone: 'मोबाइल',
    whatsappFieldPooja: 'पूजा का नाम',
    whatsappFieldDate: 'संभावित तिथि',
    whatsappFieldDateDefault: 'शुभ मुहूर्त अनुसार',
    whatsappFieldArea: 'स्थान / क्षेत्र',
    whatsappFieldSamagri: 'पूजा सामग्री',
    defaultDevotee: 'भक्त',
    footerContact: 'संपर्क:',
    footerRights: 'मुंबई पूजा (Mumbai Pooja). सर्वाधिकार सुरक्षित।',
    floatingWhatsappMsg: 'नमस्ते पं. बृजेन्द्र चतुर्वेदी जी, मुझे पूजा के बारे में बात करनी है।',
  },
  mr: {
    panditName: 'पं. बृजेन्द्र चतुर्वेदी',
    address: '302 ए, नीळकंठ अपार्टमेंट, भाईंदर पूर्व, मुंबई - 401105',
    addressEn: '302 A, Neelkanth Apt, Bhayandar East, Mumbai - 401105',
    defaultArea: 'भाईंदर पूर्व, मुंबई',
    heading: 'सर्व प्रकारच्या अनुष्ठानासाठी संपर्क साधा',
    subheading:
      'शुभ मुहूर्त, कुंडली जुळवणी, गृहप्रवेश, वास्तुशांती, कालसर्प, रुद्राभिषेक किंवा कोणत्याही वैदिक पूजेच्या बुकिंगसाठी थेट कॉल किंवा मेसेज करा.',
    callLabel: 'थेट संपर्क (Call / WhatsApp)',
    addressLabel: 'पत्ता (Address)',
    mapsLink: 'Google Maps वर पहा',
    timingNote: 'सकाळी 6:00 ते रात्री 10:00 वाजेपर्यंत बुकिंग उपलब्ध',
    formBadge: 'त्वरित पूजा बुकिंग',
    formHeading: 'पूजा बुकिंग व मुहूर्त चौकशी फॉर्म',
    nameLabel: 'तुमचे शुभ नाव *',
    namePlaceholder: 'उदा. राजेश शर्मा',
    phoneLabel: 'मोबाईल नंबर *',
    phonePlaceholder: '10 अंकी नंबर',
    poojaLabel: 'पूजा / अनुष्ठान निवडा',
    otherPoojaOption: 'इतर वैदिक अनुष्ठान / कुंडली मार्गदर्शन',
    dateLabel: 'संभाव्य तारीख (ऐच्छिक)',
    areaLabel: 'मुंबईतील ठिकाण / परिसर',
    areaPlaceholder: 'भाईंदर, मीरा रोड, बोरिवली, अंधेरी...',
    samagriLabel: 'पूजा साहित्य व्यवस्था',
    samagriYes: 'होय (गुरुजींकडून साहित्यासह)',
    samagriNo: 'नाही (आम्ही साहित्य स्वतः आणू)',
    submitBtn: 'WhatsApp वर तपशील पाठवा व बुक करा',
    whatsappMsgTitle: 'मला खालील पूजा बुक करायची आहे:',
    whatsappFieldName: 'नाव',
    whatsappFieldPhone: 'मोबाईल',
    whatsappFieldPooja: 'पूजेचे नाव',
    whatsappFieldDate: 'संभाव्य तारीख',
    whatsappFieldDateDefault: 'शुभ मुहूर्तानुसार',
    whatsappFieldArea: 'ठिकाण / परिसर',
    whatsappFieldSamagri: 'पूजा साहित्य',
    defaultDevotee: 'भक्त',
    footerContact: 'संपर्क:',
    footerRights: 'मुंबई पूजा (Mumbai Pooja). सर्व हक्क राखीव.',
    floatingWhatsappMsg: 'नमस्कार पं. बृजेन्द्र चतुर्वेदी जी, मला पूजेबद्दल बोलायचे आहे.',
  },
  en: {
    panditName: 'Pt. Brijendra Chaturvedi',
    address: '302 A, Neelkanth Apt, Bhayandar East, Mumbai - 401105',
    addressEn: '302 A, Neelkanth Apt, Bhayandar East, Mumbai - 401105',
    defaultArea: 'Bhayandar East, Mumbai',
    heading: 'Contact for All Types of Vedic Anushthan',
    subheading:
      'Call or message directly for auspicious Muhurat, Kundli matching, Griha Pravesh, Vastu Shanti, Kaal Sarp, Rudrabhishek, or any home or temple pooja booking.',
    callLabel: 'Direct Contact (Call / WhatsApp)',
    addressLabel: 'Address',
    mapsLink: 'View on Google Maps',
    timingNote: 'Bookings open daily from 6:00 AM to 10:00 PM',
    formBadge: 'Instant Pooja Booking',
    formHeading: 'Pooja Booking & Muhurat Inquiry Form',
    nameLabel: 'Your Full Name *',
    namePlaceholder: 'e.g. Rajesh Sharma',
    phoneLabel: 'Mobile Number *',
    phonePlaceholder: '10-digit mobile number',
    poojaLabel: 'Select Pooja / Anushthan',
    otherPoojaOption: 'Other Vedic Anushthan / Kundli Consultation',
    dateLabel: 'Preferred Date (Optional)',
    areaLabel: 'Area / Location in Mumbai',
    areaPlaceholder: 'Bhayandar, Mira Road, Borivali, Andheri...',
    samagriLabel: 'Pooja Samagri Preference',
    samagriYes: 'Yes (With Samagri arranged by Pandit Ji)',
    samagriNo: 'No (We will arrange Samagri ourselves)',
    submitBtn: 'Send Details & Book on WhatsApp',
    whatsappMsgTitle: 'I would like to book the following pooja:',
    whatsappFieldName: 'Name',
    whatsappFieldPhone: 'Mobile',
    whatsappFieldPooja: 'Pooja Name',
    whatsappFieldDate: 'Preferred Date',
    whatsappFieldDateDefault: 'As per auspicious Muhurat',
    whatsappFieldArea: 'Location / Area',
    whatsappFieldSamagri: 'Pooja Samagri',
    defaultDevotee: 'Devotee',
    footerContact: 'Contact:',
    footerRights: 'Mumbai Pooja. All rights reserved.',
    floatingWhatsappMsg: 'Namaste Pt. Brijendra Chaturvedi Ji, I would like to discuss a pooja booking.',
  },
};

export default function BookingFooter({ poojas }) {
  const { lang } = useLanguage();
  const t = BOOKING_DATA[lang];

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedPoojaId, setSelectedPoojaId] = useState(poojas[0].id);
  const [date, setDate] = useState('');
  const [area, setArea] = useState('');
  const [samagriPref, setSamagriPref] = useState('yes');

  const selectedPoojaObj = poojas.find((p) => p.id === selectedPoojaId);
  const poojaName = selectedPoojaObj ? selectedPoojaObj[lang].title : t.otherPoojaOption;
  const samagriText = samagriPref === 'yes' ? t.samagriYes : t.samagriNo;

  const handleSubmit = (e) => {
    e.preventDefault();
    const msg = `${t.panditName},\n${t.whatsappMsgTitle}\n\n• ${
      t.whatsappFieldName
    }: ${name || t.defaultDevotee}\n• ${t.whatsappFieldPhone}: ${phone || '-'}\n• ${
      t.whatsappFieldPooja
    }: ${poojaName}\n• ${t.whatsappFieldDate}: ${date || t.whatsappFieldDateDefault}\n• ${
      t.whatsappFieldArea
    }: ${area || t.defaultArea}\n• ${t.whatsappFieldSamagri}: ${samagriText}`;
    window.open(
      `https://wa.me/${BOOKING_DATA.whatsappNumber}?text=${encodeURIComponent(msg)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <>
      <section
        id="contact"
        className="py-16 sm:py-24 bg-gradient-to-b from-[#FFF4E6] to-[#FDE8D0] border-t border-amber-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-5 bg-[#2A0D07] text-amber-50 rounded-3xl p-7 sm:p-8 shadow-2xl flex flex-col justify-between relative overflow-hidden"
            >
              <div className="space-y-6 relative z-10">
                <AnimatedLogo size="md" lightText />

                <div>
                  <h2 className="font-devanagari text-2xl sm:text-3xl font-extrabold text-amber-100">
                    {t.heading}
                  </h2>
                  <p className="mt-2 font-devanagari text-sm text-amber-200/80 leading-relaxed">
                    {t.subheading}
                  </p>
                </div>

                <div className="space-y-4 pt-2">
                  <div className="bg-white/10 rounded-2xl p-4 border border-amber-400/20">
                    <p className="text-xs uppercase tracking-wider text-amber-300 font-semibold font-devanagari">
                      {t.callLabel}
                    </p>
                    <a
                      href={`tel:+91${BOOKING_DATA.phoneRaw}`}
                      className="text-xl font-extrabold text-white hover:text-amber-300 transition-colors mt-0.5 inline-block"
                    >
                      {BOOKING_DATA.phoneDisplay}
                    </a>
                  </div>

                  <div className="bg-white/10 rounded-2xl p-4 border border-amber-400/20">
                    <p className="text-xs uppercase tracking-wider text-amber-300 font-semibold font-devanagari">
                      {t.addressLabel}
                    </p>
                    <p className="font-devanagari font-bold text-sm text-amber-50 mt-0.5">
                      {t.address}
                    </p>
                    {lang !== 'en' && (
                      <p className="text-xs text-amber-200/80 mt-0.5">{t.addressEn}</p>
                    )}
                    <a
                      href="https://www.google.com/maps/search/?api=1&query=302+A+Neelkanth+Apt+Bhayandar+East+Mumbai+401105"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-block text-xs text-amber-300 hover:text-amber-200 mt-2 font-semibold font-devanagari underline underline-offset-4"
                    >
                      {t.mapsLink}
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-amber-400/20 text-xs font-devanagari text-amber-200/80">
                {t.timingNote}
              </div>
            </motion.div>

            <motion.form
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-7 bg-white rounded-3xl p-7 sm:p-9 border border-amber-200 shadow-xl space-y-5"
            >
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-orange-700 font-devanagari">
                  {t.formBadge}
                </span>
                <h3 className="font-devanagari text-2xl sm:text-3xl font-extrabold text-[#4A1010] mt-1">
                  {t.formHeading}
                </h3>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-devanagari font-bold text-[#6B1D1D] mb-1.5">
                    {t.nameLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.namePlaceholder}
                    className="w-full px-4 py-2.5 rounded-xl border border-amber-300 bg-[#FFFDF9] text-sm font-devanagari focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-devanagari font-bold text-[#6B1D1D] mb-1.5">
                    {t.phoneLabel}
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t.phonePlaceholder}
                    className="w-full px-4 py-2.5 rounded-xl border border-amber-300 bg-[#FFFDF9] text-sm font-devanagari focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-devanagari font-bold text-[#6B1D1D] mb-1.5">
                    {t.poojaLabel}
                  </label>
                  <select
                    value={selectedPoojaId}
                    onChange={(e) => setSelectedPoojaId(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-amber-300 bg-[#FFFDF9] text-sm font-devanagari focus:outline-none focus:ring-2 focus:ring-orange-500"
                  >
                    {poojas.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p[lang].title}
                        {lang !== 'en' ? ` (${p.en.title})` : ''}
                      </option>
                    ))}
                    <option value="other">{t.otherPoojaOption}</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-devanagari font-bold text-[#6B1D1D] mb-1.5">
                    {t.dateLabel}
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full min-w-0 px-4 py-2.5 rounded-xl border border-amber-300 bg-[#FFFDF9] text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-devanagari font-bold text-[#6B1D1D] mb-1.5">
                    {t.areaLabel}
                  </label>
                  <input
                    type="text"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    placeholder={t.areaPlaceholder}
                    className="w-full px-4 py-2.5 rounded-xl border border-amber-300 bg-[#FFFDF9] text-sm font-devanagari focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-devanagari font-bold text-[#6B1D1D] mb-1.5">
                    {t.samagriLabel}
                  </label>
                  <select
                    value={samagriPref}
                    onChange={(e) => setSamagriPref(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-amber-300 bg-[#FFFDF9] text-sm font-devanagari focus:outline-none focus:ring-2 focus:ring-orange-500"
                  >
                    <option value="yes">{t.samagriYes}</option>
                    <option value="no">{t.samagriNo}</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center py-3.5 px-6 rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white font-devanagari font-bold text-base shadow-lg shadow-emerald-900/20 transition-all hover:scale-[1.01] cursor-pointer"
              >
                <span>{t.submitBtn}</span>
              </button>
            </motion.form>
          </div>
        </div>
      </section>

      {/* Rich Devotional Footer */}
      <footer className="bg-[#1F0804] text-amber-100/80 pt-10 pb-24 sm:pb-24 md:pb-12 border-t border-amber-500/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <AnimatedLogo size="sm" lightText />
          <div className="text-center md:text-right font-devanagari text-xs sm:text-sm space-y-1">
            <p className="text-amber-200 font-semibold">
              {t.panditName} • {t.address}
            </p>
            <p>
              {t.footerContact}{' '}
              <a href={`tel:+91${BOOKING_DATA.phoneRaw}`} className="text-amber-300 font-bold">
                {BOOKING_DATA.phoneDisplay}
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
          href={`https://wa.me/${BOOKING_DATA.whatsappNumber}?text=${encodeURIComponent(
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
          href={`tel:+91${BOOKING_DATA.phoneRaw}`}
          aria-label="Call Pandit Ji"
          className="w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-gradient-to-br from-orange-500 to-red-700 text-white shadow-xl flex items-center justify-center border-2 border-amber-200"
        >
          <Phone className="w-5 h-5 sm:w-6 sm:h-6" />
        </motion.a>
      </div>
    </>
  );
}
