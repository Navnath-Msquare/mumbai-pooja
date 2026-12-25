import { motion } from 'framer-motion';
import { useLanguage } from '../context/useLanguage';

const ABOUT_DATA = {
  phoneDisplay: '+91 99873 46651',
  phoneRaw: '9987346651',
  hi: {
    panditName: 'पं. बृजेन्द्र चतुर्वेदी',
    panditNameEn: 'Pt. Brijendra Chaturvedi',
    traditionBadge: 'काशी एवं त्र्यंबकेश्वर वैदिक परंपरा',
    sectionBadge: 'आचार्य परिचय एवं सेवा क्षेत्र',
    headingStart: 'श्रद्धा, शुद्ध मंत्रोच्चार एवं ',
    headingHighlight: 'संपूर्ण वैदिक अनुष्ठान',
    headingEnd: ' के विश्वसनीय आचार्य',
    bioEnd:
      'मुंबई एवं भायन्दर क्षेत्र के प्रतिष्ठित और अनुभवी वैदिक आचार्य हैं, जो वर्षों से श्रीगणेश पूजा, श्री सत्यनारायण पूजा, रुद्राभिषेक, सवा लाख महामृत्युंजय अनुष्ठान, वास्तु व गृहप्रवेश, नवचण्डी-शतचण्डी, कालसर्प दोष निवारण, गृहशांति, श्रीमद्भागवत कथा, अखंड रामायण पारायण, शुभ विवाह एवं जनेऊ संस्कार पूर्ण शास्त्रीय विधि से संपन्न कराते हैं।',
    addressLabel: 'संपर्क स्थान / Address',
    address: '302 ए, नीलकंठ अपार्टमेंट, भायन्दर पूर्व, मुंबई - 401105',
    addressEn: '302 A, Neelkanth Apt, Bhayandar East, Mumbai - 401105',
    areasLabel: 'सेवा क्षेत्र:',
    serviceAreas: ['भायन्दर पूर्व व पश्चिम', 'मीरा रोड', 'बोरीवली व कांदिवली', 'दहिसर व मलाड', 'अंधेरी से दक्षिण मुंबई', 'ठाणे व नवी मुंबई'],
    highlights: [
      {
        title: 'शुद्ध वैदिक विधि-विधान',
        desc: 'काशी एवं त्र्यंबकेश्वर परंपरा के अनुसार शुद्ध संस्कृत मंत्रोच्चार एवं पूर्ण शास्त्रीय विधि से पूजा।',
      },
      {
        title: 'संपूर्ण सामग्री मार्गदर्शन',
        desc: 'प्रत्येक पूजा की पूरी सामग्री सूची पहले से उपलब्ध कराई जाती है, या आवश्यकतानुसार हमारे द्वारा व्यवस्थित की जाती है।',
      },
      {
        title: 'निःशुल्क मुहूर्त व कुंडली परामर्श',
        desc: 'गृहप्रवेश, विवाह, जनेऊ या दोष निवारण हेतु शुभ मुहूर्त और कुंडली विश्लेषण की निःशुल्क सुविधा।',
      },
      {
        title: 'सम्पूर्ण मुंबई में सेवा उपलब्ध',
        desc: 'भायन्दर, मीरा रोड, बोरीवली, अंधेरी, ठाणे से दक्षिण मुंबई तक आपके घर या मंदिर में समय पर आगमन।',
      },
    ],
  },
  mr: {
    panditName: 'पं. बृजेन्द्र चतुर्वेदी',
    panditNameEn: 'Pt. Brijendra Chaturvedi',
    traditionBadge: 'काशी व त्र्यंबकेश्वर वैदिक परंपरा',
    sectionBadge: 'आचार्य परिचय व सेवा क्षेत्र',
    headingStart: 'श्रद्धा, शुद्ध मंत्रोच्चार आणि ',
    headingHighlight: 'संपूर्ण वैदिक अनुष्ठानासाठी',
    headingEnd: ' विश्वासार्ह आचार्य',
    bioEnd:
      'हे मुंबई व भाईंदर परिसरातील प्रतिष्ठित आणि अनुभवी वैदिक आचार्य आहेत. ते अनेक वर्षांपासून श्रीगणेश पूजा, श्री सत्यनारायण पूजा, रुद्राभिषेक, सव्वा लाख महामृत्युंजय अनुष्ठान, वास्तू व गृहप्रवेश, नवचण्डी-शतचण्डी, कालसर्प दोष निवारण, गृहशांती, श्रीमद्भागवत कथा, अखंड रामायण पारायण, शुभ विवाह आणि मुंज (जनेऊ) संस्कार पूर्ण शास्त्रीय विधीने संपन्न करतात.',
    addressLabel: 'संपर्क पत्ता / Address',
    address: '302 ए, नीळकंठ अपार्टमेंट, भाईंदर पूर्व, मुंबई - 401105',
    addressEn: '302 A, Neelkanth Apt, Bhayandar East, Mumbai - 401105',
    areasLabel: 'सेवा क्षेत्र:',
    serviceAreas: ['भाईंदर पूर्व व पश्चिम', 'मीरा रोड', 'बोरिवली व कांदिवली', 'दहिसर व मालाड', 'अंधेरी ते दक्षिण मुंबई', 'ठाणे व नवी मुंबई'],
    highlights: [
      {
        title: 'शुद्ध वैदिक विधी-विधान',
        desc: 'काशी व त्र्यंबकेश्वर परंपरेनुसार शुद्ध संस्कृत मंत्रोच्चार व पूर्ण शास्त्रीय विधीने पूजा.',
      },
      {
        title: 'संपूर्ण साहित्य मार्गदर्शन',
        desc: 'प्रत्येक पूजेची संपूर्ण साहित्य यादी आधीच दिली जाते किंवा गरजेनुसार आमच्याकडून व्यवस्था केली जाते.',
      },
      {
        title: 'निःशुल्क मुहूर्त व कुंडली सल्ला',
        desc: 'गृहप्रवेश, विवाह, मुंज किंवा दोष निवारणासाठी शुभ मुहूर्त व कुंडली तपासणीची मोफत सुविधा.',
      },
      {
        title: 'संपूर्ण मुंबईत सेवा उपलब्ध',
        desc: 'भाईंदर, मीरा रोड, बोरिवली, अंधेरी, ठाणे ते दक्षिण मुंबईपर्यंत तुमच्या घरी किंवा मंदिरात वेळेवर आगमन.',
      },
    ],
  },
  en: {
    panditName: 'Pt. Brijendra Chaturvedi',
    panditNameEn: 'Pt. Brijendra Chaturvedi',
    traditionBadge: 'Kashi & Trimbakeshwar Vedic Tradition',
    sectionBadge: 'About Acharya & Service Areas',
    headingStart: 'Trusted Acharya for Devotion, Pure Mantras & ',
    headingHighlight: 'Complete Vedic Anushthan',
    headingEnd: '',
    bioEnd:
      'is a respected and experienced Vedic Acharya serving Bhayandar and Mumbai for years. He performs Shri Ganesh Puja, Shri Satyanarayan Puja, Rudrabhishek, Sawa Lakh Mahamrityunjay Anushthan, Vastu & Griha Pravesh, Navchandi-Shatchandi, Kaal Sarp Dosh Nivaran, Griha Shanti, Shrimad Bhagwat Katha, Akhand Ramayan Parayan, Vedic Vivah, and Janeu Sanskar strictly according to Vedic scriptures.',
    addressLabel: 'Address / Location',
    address: '302 A, Neelkanth Apt, Bhayandar East, Mumbai - 401105',
    addressEn: '302 A, Neelkanth Apt, Bhayandar East, Mumbai - 401105',
    areasLabel: 'Service Areas:',
    serviceAreas: ['Bhayandar East & West', 'Mira Road', 'Borivali & Kandivali', 'Dahisar & Malad', 'Andheri to South Mumbai', 'Thane & Navi Mumbai'],
    highlights: [
      {
        title: 'Authentic Shastrokta Vidhi',
        desc: 'Pure Sanskrit chanting and complete scriptural procedures following Kashi & Trimbakeshwar traditions.',
      },
      {
        title: 'Complete Samagri Guidance',
        desc: 'Full material checklists are shared in advance, or fresh pure samagri can be arranged directly by us.',
      },
      {
        title: 'Free Muhurat & Kundli Check',
        desc: 'Complimentary auspicious date selection and horoscope guidance for Griha Pravesh, marriage, or dosh remedies.',
      },
      {
        title: 'Home Visit Across Mumbai',
        desc: 'Punctual home & temple visits across Bhayandar, Mira Road, Borivali, Andheri, Thane, and South Mumbai.',
      },
    ],
  },
};

export default function AboutPandit() {
  const { lang } = useLanguage();
  const t = ABOUT_DATA[lang];

  return (
    <section
      id="panditji"
      className="py-16 sm:py-24 bg-gradient-to-b from-[#FFF4E6] via-[#FFF9F2] to-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Pandit Ji Portrait with Sacred Frame */}
          <motion.div
            initial={{ opacity: 0, x: -36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto max-w-md">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
                className="absolute -inset-4 rounded-[2.2rem] border-2 border-dashed border-amber-400/50 pointer-events-none"
              />

              <div className="relative rounded-[2rem] overflow-hidden border-4 border-amber-300 shadow-2xl shadow-orange-950/20 bg-[#3A120A]">
                <img
                  src="/images/pandit-ji.jpg"
                  alt={t.panditName}
                  className="w-full h-[360px] sm:h-[420px] lg:h-[460px] object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#240905] via-[#240905]/80 to-transparent p-6 text-white">
                  <div className="inline-flex items-center px-3 py-1 rounded-full bg-amber-400/20 border border-amber-300/40 text-amber-200 text-xs font-semibold mb-2 font-devanagari">
                    <span>{t.traditionBadge}</span>
                  </div>
                  <h3 className="font-devanagari text-2xl font-extrabold text-amber-100">
                    {t.panditName}
                  </h3>
                  <p className="text-xs sm:text-sm text-amber-200/85">
                    {t.panditNameEn} • {ABOUT_DATA.phoneDisplay}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* About Text & Benefits */}
          <motion.div
            initial={{ opacity: 0, x: 36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-orange-100 border border-orange-300 text-orange-900 text-xs font-bold uppercase tracking-wider font-devanagari">
              <span>{t.sectionBadge}</span>
            </div>

            <h2 className="font-devanagari text-3xl sm:text-4xl font-extrabold text-[#4A1010] leading-snug">
              {t.headingStart}
              <span className="text-[#C2410C]">{t.headingHighlight}</span>
              {t.headingEnd}
            </h2>

            <p className="font-devanagari text-[#4A2E20] text-base sm:text-lg leading-relaxed">
              <strong className="text-[#7C2D12]">{t.panditName}</strong> {t.bioEnd}
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {t.highlights.map((b, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="p-4 rounded-2xl bg-white hover:bg-gradient-to-br hover:from-[#FFF5E4] hover:to-[#FDE7C6] border border-amber-200/90 hover:border-orange-400 shadow-sm hover:shadow-lg hover:shadow-orange-600/15 transition-all duration-300"
                >
                  <h4 className="font-devanagari font-bold text-[#4A1010] text-base">{b.title}</h4>
                  <p className="text-xs font-devanagari text-[#5C3A28] mt-1 leading-relaxed">
                    {b.desc}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="rounded-2xl bg-gradient-to-r from-[#4A1010] to-[#7C2D12] text-amber-50 p-5 shadow-lg">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-amber-400/20 pb-4 mb-4">
                <div>
                  <p className="text-xs uppercase tracking-wider text-amber-300 font-semibold font-devanagari">
                    {t.addressLabel}
                  </p>
                  <p className="font-devanagari font-bold text-sm sm:text-base mt-0.5">
                    {t.address}
                  </p>
                  {lang !== 'en' && (
                    <p className="text-xs text-amber-200/80">{t.addressEn}</p>
                  )}
                </div>
                <a
                  href={`tel:+91${ABOUT_DATA.phoneRaw}`}
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-amber-400 hover:bg-amber-300 text-[#3A1008] font-bold text-sm shrink-0 transition-colors"
                >
                  <span>{ABOUT_DATA.phoneRaw}</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs text-amber-300 font-semibold mr-1 font-devanagari">
                  {t.areasLabel}
                </span>
                {t.serviceAreas.map((area) => (
                  <span
                    key={area}
                    className="text-xs px-2.5 py-1 rounded-full bg-white/10 border border-amber-300/25 text-amber-100 font-devanagari"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
