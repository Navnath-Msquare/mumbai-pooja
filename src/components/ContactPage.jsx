import { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/useLanguage';
import AnimatedLogo from './AnimatedLogo';

const CONTACT_DATA = {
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
  },
};

export default function ContactPage({ poojas }) {
  const { lang } = useLanguage();
  const t = CONTACT_DATA[lang];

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
      `https://wa.me/${CONTACT_DATA.whatsappNumber}?text=${encodeURIComponent(msg)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <section
      id="contact"
      className="py-12 sm:py-20 bg-gradient-to-b from-[#FFF4E6] to-[#FDE8D0] min-h-[75vh]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 bg-[#2A0D07] text-amber-50 rounded-3xl p-7 sm:p-8 shadow-2xl flex flex-col justify-between relative overflow-hidden"
          >
            <div className="space-y-6 relative z-10">
              <AnimatedLogo size="md" lightText />

              <div>
                <h1 className="font-devanagari text-2xl sm:text-3xl font-extrabold text-amber-100">
                  {t.heading}
                </h1>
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
                    href={`tel:+91${CONTACT_DATA.phoneRaw}`}
                    className="text-xl font-extrabold text-white hover:text-amber-300 transition-colors mt-0.5 inline-block"
                  >
                    {CONTACT_DATA.phoneDisplay}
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
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7 bg-white rounded-3xl p-7 sm:p-9 border border-amber-200 shadow-xl space-y-5"
          >
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-orange-700 font-devanagari">
                {t.formBadge}
              </span>
              <h2 className="font-devanagari text-2xl sm:text-3xl font-extrabold text-[#4A1010] mt-1">
                {t.formHeading}
              </h2>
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
  );
}
