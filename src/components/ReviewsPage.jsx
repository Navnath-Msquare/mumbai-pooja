import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/useLanguage';

const STORAGE_KEY = 'mumbai_pooja_reviews_v1';

const REVIEWS_TEXT = {
  hi: {
    badge: 'भक्तों के अनुभव एवं समीक्षा',
    headingStart: 'भक्तों की ',
    headingHighlight: 'श्रद्धापूर्ण समीक्षाएं',
    subheading:
      'मुंबई एवं भायन्दर के परिवारों द्वारा पं. बृजेन्द्र चतुर्वेदी जी के वैदिक अनुष्ठानों के प्रति साझा किए गए सच्चे अनुभव।',
    avgRatingLabel: 'औसत संतुष्टि रेटिंग',
    totalReviewsSuffix: 'सत्यापित समीक्षाएं',
    filterAll: 'सभी पूजाएं',
    formHeading: 'अपना अनुभव व समीक्षा लिखें',
    formSubheading: 'यदि आपने हमारे द्वारा कोई पूजा या अनुष्ठान करवाया है, तो कृपया अपना फीडबैक साझा करें।',
    nameLabel: 'आपका नाम *',
    namePlaceholder: 'जैसे: अमित तिवारी',
    areaLabel: 'स्थान / क्षेत्र *',
    areaPlaceholder: 'जैसे: भायन्दर पूर्व, मीरा रोड',
    poojaLabel: 'पूजा चुनें',
    ratingLabel: 'आपकी रेटिंग',
    messageLabel: 'आपका अनुभव / समीक्षा *',
    messagePlaceholder: 'पूजा विधि, मंत्रोच्चार एवं अनुभव के बारे में लिखें...',
    submitBtn: 'समीक्षा सबमिट करें',
    successMsg: 'धन्यवाद! आपकी समीक्षा सफलतापूर्वक जोड़ दी गई है।',
    validationMsg: 'कृपया नाम, स्थान और समीक्षा सही से भरें।',
    noFilterResults: 'इस पूजा के लिए अभी कोई समीक्षा नहीं है। पहले समीक्षक बनें!',
    showAllBtn: 'सभी समीक्षाएं देखें',
    removeBtn: 'हटाएं',
    bookCta: 'पूजा बुक करने हेतु संपर्क करें →',
    starsSuffix: 'स्टार',
    defaultReviews: [
      {
        id: 'rev-1',
        name: 'राजेश एवं सीमा शर्मा',
        area: 'भायन्दर पूर्व, मुंबई',
        poojaId: 'vastu-grihapravesh',
        poojaTitle: 'वास्तु पूजा व गृहप्रवेश',
        rating: 5,
        date: 'दिसंबर 2026',
        comment:
          'हमारे नए फ्लैट में पं. बृजेन्द्र चतुर्वेदी जी ने अत्यंत शांत, शुद्ध और शास्त्रीय विधि से वास्तु शांति व गृहप्रवेश करवाया। सभी पूजा सामग्री भी समय पर और उत्तम गुणवत्ता की थी।',
      },
      {
        id: 'rev-2',
        name: 'डॉ. विवेक जोशी',
        area: 'मीरा रोड, मुंबई',
        poojaId: 'rudrabhishek-mahamrityunjay',
        poojaTitle: 'रुद्राभिषेक व महामृत्युंजय अनुष्ठान',
        rating: 5,
        date: 'नवंबर 2026',
        comment:
          'माता जी के स्वास्थ्य लाभ हेतु महामृत्युंजय अनुष्ठान और रुद्राभिषेक करवाया। वैदिक मंत्रोच्चार से पूरे घर में अद्भुत सकारात्मक ऊर्जा और शांति का अनुभव हुआ।',
      },
      {
        id: 'rev-3',
        name: 'संदीप कुलकर्णी',
        area: 'बोरीवली पश्चिम, मुंबई',
        poojaId: 'satyanarayan-puja',
        poojaTitle: 'श्री सत्यनारायण पूजा',
        rating: 5,
        date: 'अक्टूबर 2026',
        comment:
          'परिवार के सभी सदस्यों को सत्यनारायण कथा का सरल और मधुर अर्थ सुनकर बहुत आनंद आया। पंडित जी का स्वभाव अत्यंत विनम्र व समय के पाबंद हैं।',
      },
      {
        id: 'rev-4',
        name: 'निखिल पटेल',
        area: 'कांदिवली पूर्व, मुंबई',
        poojaId: 'kaal-sarp-puja',
        poojaTitle: 'कालसर्प दोष निवारण पूजा',
        rating: 5,
        date: 'सितंबर 2026',
        comment:
          'कुंडली विश्लेषण के बाद कालसर्प शांति करवाई। गुरुजी ने प्रत्येक विधि का महत्व विस्तार से समझाया और पूजा के बाद मन को अपार शांति मिली।',
      },
    ],
  },
  mr: {
    badge: 'भक्तांचे अनुभव व अभिप्राय',
    headingStart: 'भक्तांचे ',
    headingHighlight: 'श्रद्धापूर्ण अभिप्राय',
    subheading:
      'मुंबई व भाईंदरमधील कुटुंबांनी पं. बृजेन्द्र चतुर्वेदी जी यांच्या वैदिक पूजेबद्दल शेअर केलेले अनुभव.',
    avgRatingLabel: 'सरासरी समाधान रेटिंग',
    totalReviewsSuffix: 'भक्त अभिप्राय',
    filterAll: 'सर्व पूजा',
    formHeading: 'तुमचा अनुभव व अभिप्राय नोंदवा',
    formSubheading: 'तुम्ही आमच्याकडून पूजा किंवा अनुष्ठान केले असल्यास कृपया तुमचा अभिप्राय द्या.',
    nameLabel: 'तुमचे नाव *',
    namePlaceholder: 'उदा. अमित तिवारी',
    areaLabel: 'ठिकाण / परिसर *',
    areaPlaceholder: 'उदा. भाईंदर पूर्व, मीरा रोड',
    poojaLabel: 'पूजा निवडा',
    ratingLabel: 'तुमचे रेटिंग',
    messageLabel: 'तुमचा अनुभव / अभिप्राय *',
    messagePlaceholder: 'पूजा विधी, मंत्रोच्चार व अनुभवाबद्दल लिहा...',
    submitBtn: 'अभिप्राय सबमिट करा',
    successMsg: 'धन्यवाद! तुमचा अभिप्राय यशस्वीरित्या जोडला गेला आहे.',
    validationMsg: 'कृपया नाव, ठिकाण आणि अभिप्राय नीट भरा.',
    noFilterResults: 'या पूजेसाठी अद्याप अभिप्राय नाही. पहिला अभिप्राय नोंदवा!',
    showAllBtn: 'सर्व अभिप्राय पहा',
    removeBtn: 'काढून टाका',
    bookCta: 'पूजा बुकिंगसाठी संपर्क साधा →',
    starsSuffix: 'स्टार',
    defaultReviews: [
      {
        id: 'rev-1',
        name: 'राजेश व सीमा शर्मा',
        area: 'भाईंदर पूर्व, मुंबई',
        poojaId: 'vastu-grihapravesh',
        poojaTitle: 'वास्तू पूजा व गृहप्रवेश',
        rating: 5,
        date: 'डिसेंबर 2026',
        comment:
          'आमच्या नवीन फ्लॅटमध्ये पं. बृजेन्द्र चतुर्वेदी जी यांनी अतिशय शांत आणि शास्त्रोक्त पद्धतीने वास्तुशांती व गृहप्रवेश संपन्न केला. सर्व साहित्य वेळेत व उत्तम दर्जाचे होते.',
      },
      {
        id: 'rev-2',
        name: 'डॉ. विवेक जोशी',
        area: 'मीरा रोड, मुंबई',
        poojaId: 'rudrabhishek-mahamrityunjay',
        poojaTitle: 'रुद्राभिषेक व महामृत्युंजय अनुष्ठान',
        rating: 5,
        date: 'नोव्हेंबर 2026',
        comment:
          'आईच्या उत्तम आरोग्यासाठी महामृत्युंजय अनुष्ठान व रुद्राभिषेक केला. शुद्ध मंत्रोच्चारामुळे घरात सकारात्मक ऊर्जा व मनःशांती अनुभवली.',
      },
      {
        id: 'rev-3',
        name: 'संदीप कुलकर्णी',
        area: 'बोरिवली पश्चिम, मुंबई',
        poojaId: 'satyanarayan-puja',
        poojaTitle: 'श्री सत्यनारायण पूजा',
        rating: 5,
        date: 'ऑक्टोबर 2026',
        comment:
          'संपूर्ण कुटुंबाला सत्यनारायण कथेचा सोपा अर्थ ऐकून खूप आनंद झाला. गुरुजी अत्यंत विनम्र व वक्तशीर आहेत.',
      },
      {
        id: 'rev-4',
        name: 'निखिल पटेल',
        area: 'कांदिवली पूर्व, मुंबई',
        poojaId: 'kaal-sarp-puja',
        poojaTitle: 'कालसर्प दोष निवारण पूजा',
        rating: 5,
        date: 'सप्टेंबर 2026',
        comment:
          'कुंडली तपासणीनंतर कालसर्प शांती पूजा केली. गुरुजींनी प्रत्येक विधीचे महत्त्व समजावून सांगितले आणि खूप समाधान वाटले.',
      },
    ],
  },
  en: {
    badge: 'Devotee Feedback & Testimonials',
    headingStart: 'Trusted ',
    headingHighlight: 'Devotee Reviews',
    subheading:
      'Genuine experiences shared by families across Bhayandar, Mira Road, and Mumbai after performing Vedic rituals with Pt. Brijendra Chaturvedi Ji.',
    avgRatingLabel: 'Average Satisfaction Rating',
    totalReviewsSuffix: 'Devotee Reviews',
    filterAll: 'All Poojas',
    formHeading: 'Share Your Pooja Feedback',
    formSubheading: 'Had a pooja performed by Pandit Ji? Leave your review and blessings below.',
    nameLabel: 'Your Name *',
    namePlaceholder: 'e.g. Amit Tiwari',
    areaLabel: 'Area / City *',
    areaPlaceholder: 'e.g. Bhayandar East, Mira Road',
    poojaLabel: 'Select Pooja',
    ratingLabel: 'Your Rating',
    messageLabel: 'Your Review / Experience *',
    messagePlaceholder: 'Share how the ritual, mantra explanation, and arrangements went...',
    submitBtn: 'Submit Review',
    successMsg: 'Thank you! Your review has been published.',
    validationMsg: 'Please enter valid name, area, and review text.',
    noFilterResults: 'No reviews for this pooja yet. Be the first to share one!',
    showAllBtn: 'Show All Reviews',
    removeBtn: 'Remove',
    bookCta: 'Proceed to Book a Pooja →',
    starsSuffix: 'Stars',
    defaultReviews: [
      {
        id: 'rev-1',
        name: 'Rajesh & Seema Sharma',
        area: 'Bhayandar East, Mumbai',
        poojaId: 'vastu-grihapravesh',
        poojaTitle: 'Vastu Puja & Griha Pravesh',
        rating: 5,
        date: 'December 2026',
        comment:
          'Pt. Brijendra Chaturvedi Ji conducted our new flat Griha Pravesh and Vastu Shanti with remarkable serenity and scriptural precision. All samagri arrived fresh and on time.',
      },
      {
        id: 'rev-2',
        name: 'Dr. Vivek Joshi',
        area: 'Mira Road, Mumbai',
        poojaId: 'rudrabhishek-mahamrityunjay',
        poojaTitle: 'Rudrabhishek & Mahamrityunjay Anushthan',
        rating: 5,
        date: 'November 2026',
        comment:
          'Booked Rudrabhishek and Mahamrityunjay Jaap for my mother’s health recovery. The pure Sanskrit chanting filled our home with peace and positive energy.',
      },
      {
        id: 'rev-3',
        name: 'Sandeep Kulkarni',
        area: 'Borivali West, Mumbai',
        poojaId: 'satyanarayan-puja',
        poojaTitle: 'Shri Satyanarayan Puja',
        rating: 5,
        date: 'October 2026',
        comment:
          'Everyone in the family loved how Pandit Ji explained all five chapters clearly in simple language. Very punctual, humble, and knowledgeable.',
      },
      {
        id: 'rev-4',
        name: 'Nikhil Patel',
        area: 'Kandivali East, Mumbai',
        poojaId: 'kaal-sarp-puja',
        poojaTitle: 'Kaal Sarp Dosh Nivaran Puja',
        rating: 5,
        date: 'September 2026',
        comment:
          'Got Kaal Sarp Dosh Nivaran performed after a Kundli review. Guruji explained every ritual step patiently and gave us great peace of mind.',
      },
    ],
  },
};

function StarRow({ rating, interactive = false, onSelect }) {
  return (
    <div className="inline-flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = star <= rating;
        const svg = (
          <svg
            viewBox="0 0 24 24"
            className={`w-5 h-5 ${
              filled ? 'text-amber-500 fill-amber-400' : 'text-amber-200 fill-amber-100'
            }`}
            aria-hidden="true"
          >
            <path d="M12 2.5l2.92 5.91 6.53.95-4.72 4.6 1.11 6.5L12 17.39l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.5z" />
          </svg>
        );
        if (!interactive) return <span key={star}>{svg}</span>;
        return (
          <button
            key={star}
            type="button"
            onClick={() => onSelect(star)}
            aria-label={`${star} star`}
            className="p-1 rounded-lg hover:scale-110 transition-transform cursor-pointer"
          >
            {svg}
          </button>
        );
      })}
    </div>
  );
}

export default function ReviewsPage({ poojas, onNavigate }) {
  const { lang } = useLanguage();
  const t = REVIEWS_TEXT[lang];

  const [customReviews, setCustomReviews] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [filterPoojaId, setFilterPoojaId] = useState('all');
  const [name, setName] = useState('');
  const [area, setArea] = useState('');
  const [poojaId, setPoojaId] = useState(poojas[0].id);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const allReviews = useMemo(() => {
    const localizedCustom = customReviews.map((r) => {
      const matched = poojas.find((p) => p.id === r.poojaId);
      return {
        ...r,
        poojaTitle: matched ? matched[lang].title : r.poojaTitle,
      };
    });
    return [...localizedCustom, ...t.defaultReviews];
  }, [customReviews, t.defaultReviews, poojas, lang]);

  const filteredReviews = useMemo(() => {
    if (filterPoojaId === 'all') return allReviews;
    return allReviews.filter((r) => r.poojaId === filterPoojaId);
  }, [allReviews, filterPoojaId]);

  const avgRating = useMemo(() => {
    if (!allReviews.length) return '5.0';
    const sum = allReviews.reduce((acc, r) => acc + Number(r.rating || 5), 0);
    return (sum / allReviews.length).toFixed(1);
  }, [allReviews]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanArea = area.trim();
    const cleanComment = comment.trim();

    if (!cleanName || !cleanArea || !cleanComment) {
      setErrorMsg(t.validationMsg);
      return;
    }

    setErrorMsg('');
    const matched = poojas.find((p) => p.id === poojaId);
    const newReview = {
      id: `user-${Date.now()}`,
      isCustom: true,
      name: cleanName,
      area: cleanArea,
      poojaId,
      poojaTitle: matched ? matched[lang].title : '',
      rating,
      date: new Date().toLocaleDateString(lang === 'en' ? 'en-IN' : 'hi-IN', {
        month: 'long',
        year: 'numeric',
      }),
      comment: cleanComment,
    };

    const updated = [newReview, ...customReviews];
    setCustomReviews(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore storage errors
    }

    setFilterPoojaId('all');
    setName('');
    setArea('');
    setComment('');
    setRating(5);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleDeleteCustomReview = (id) => {
    const updated = customReviews.filter((r) => r.id !== id);
    setCustomReviews(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore storage errors
    }
  };

  return (
    <section className="py-12 sm:py-20 sacred-pattern min-h-[75vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header & Rating Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-xs font-bold uppercase tracking-wider mb-3 font-devanagari">
            {t.badge}
          </span>
          <h1 className="font-devanagari text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#4A1010] leading-tight">
            {t.headingStart}
            <span className="text-[#C2410C]">{t.headingHighlight}</span>
          </h1>
          <p className="mt-3 text-[#5C3A28] font-devanagari text-base sm:text-lg">{t.subheading}</p>

          {/* Rating Summary Pill */}
          <div className="mt-7 inline-flex flex-wrap items-center justify-center gap-4 px-6 py-3.5 rounded-2xl bg-white border border-amber-300 shadow-md">
            <div className="flex items-center gap-2.5">
              <span className="text-2xl sm:text-3xl font-extrabold text-[#9A3412]">{avgRating}</span>
              <div className="text-left">
                <StarRow rating={5} />
                <p className="text-xs font-devanagari text-[#5C3A28]">{t.avgRatingLabel}</p>
              </div>
            </div>
            <span className="hidden sm:inline h-8 w-px bg-amber-200" />
            <div className="text-sm font-devanagari font-bold text-[#4A1010]">
              {allReviews.length} {t.totalReviewsSuffix}
            </div>
          </div>
        </motion.div>

        {/* Main 2-Column Layout: Reviews List + Feedback Form */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left: Filter & Reviews Grid */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <select
                value={filterPoojaId}
                onChange={(e) => setFilterPoojaId(e.target.value)}
                aria-label={t.poojaLabel}
                className="px-4 py-2 rounded-full bg-white border border-amber-300 text-sm font-devanagari font-semibold text-[#4A1010] focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                <option value="all">{t.filterAll}</option>
                {poojas.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p[lang].title}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="text-sm font-devanagari font-bold text-[#C2410C] hover:text-[#7C2D12] underline underline-offset-4 cursor-pointer"
              >
                {t.bookCta}
              </button>
            </div>

            {filteredReviews.length === 0 ? (
              <div className="bg-white rounded-3xl p-8 border border-amber-200 text-center space-y-3">
                <p className="font-devanagari text-sm sm:text-base text-[#5C3A28] font-semibold">
                  {t.noFilterResults}
                </p>
                <button
                  type="button"
                  onClick={() => setFilterPoojaId('all')}
                  className="px-5 py-2 rounded-full bg-orange-600 hover:bg-orange-700 text-white text-xs sm:text-sm font-devanagari font-bold cursor-pointer"
                >
                  {t.showAllBtn}
                </button>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 gap-5">
                {filteredReviews.map((rev, idx) => (
                  <motion.article
                    key={rev.id}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: idx * 0.05 }}
                    className="bg-white hover:bg-gradient-to-br hover:from-[#FFF5E4] hover:to-[#FDE7C6] rounded-3xl p-5 border border-amber-200 hover:border-orange-500 shadow-sm hover:shadow-xl hover:shadow-orange-600/15 transition-all duration-300 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <StarRow rating={rev.rating} />
                        <span className="text-[11px] font-devanagari text-amber-800/70">
                          {rev.date}
                        </span>
                      </div>

                      <span className="inline-block px-3 py-1 rounded-full bg-amber-100 text-[#7C2D12] text-xs font-bold font-devanagari border border-amber-200">
                        {rev.poojaTitle}
                      </span>

                      <p className="font-devanagari text-sm text-[#3F2316] leading-relaxed">
                        “{rev.comment}”
                      </p>
                    </div>

                    <div className="pt-3 border-t border-amber-100 flex items-end justify-between gap-2">
                      <div>
                        <p className="font-devanagari font-bold text-[#4A1010] text-sm">{rev.name}</p>
                        <p className="font-devanagari text-xs text-[#7C2D12]/80">{rev.area}</p>
                      </div>
                      {rev.isCustom && (
                        <button
                          type="button"
                          onClick={() => handleDeleteCustomReview(rev.id)}
                          className="text-[11px] font-devanagari font-semibold text-red-700 hover:text-red-900 underline cursor-pointer"
                        >
                          {t.removeBtn}
                        </button>
                      )}
                    </div>
                  </motion.article>
                ))}
              </div>
            )}
          </div>

          {/* Right: Interactive Review Submission Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-amber-300 shadow-xl space-y-4 lg:sticky lg:top-28"
          >
            <div>
              <h2 className="font-devanagari text-2xl font-extrabold text-[#4A1010]">
                {t.formHeading}
              </h2>
              <p className="mt-1 font-devanagari text-xs sm:text-sm text-[#5C3A28]">
                {t.formSubheading}
              </p>
            </div>

            {submitted && (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs sm:text-sm font-devanagari font-semibold">
                {t.successMsg}
              </div>
            )}

            {errorMsg && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-300 text-red-800 text-xs sm:text-sm font-devanagari font-semibold">
                {errorMsg}
              </div>
            )}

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
                {t.areaLabel}
              </label>
              <input
                type="text"
                required
                value={area}
                onChange={(e) => setArea(e.target.value)}
                placeholder={t.areaPlaceholder}
                className="w-full px-4 py-2.5 rounded-xl border border-amber-300 bg-[#FFFDF9] text-sm font-devanagari focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            <div>
              <label className="block text-xs font-devanagari font-bold text-[#6B1D1D] mb-1.5">
                {t.poojaLabel}
              </label>
              <select
                value={poojaId}
                onChange={(e) => setPoojaId(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-amber-300 bg-[#FFFDF9] text-sm font-devanagari focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                {poojas.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p[lang].title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-devanagari font-bold text-[#6B1D1D] mb-1.5">
                {t.ratingLabel} ({rating}/5 {t.starsSuffix})
              </label>
              <StarRow rating={rating} interactive onSelect={setRating} />
            </div>

            <div>
              <label className="block text-xs font-devanagari font-bold text-[#6B1D1D] mb-1.5">
                {t.messageLabel}
              </label>
              <textarea
                required
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder={t.messagePlaceholder}
                className="w-full px-4 py-2.5 rounded-xl border border-amber-300 bg-[#FFFDF9] text-sm font-devanagari focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 px-6 rounded-2xl bg-gradient-to-r from-[#EA580C] to-[#9A3412] hover:from-[#C2410C] hover:to-[#7C2D12] text-white font-devanagari font-bold text-sm sm:text-base shadow-lg transition-all hover:scale-[1.01] cursor-pointer"
            >
              {t.submitBtn}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
