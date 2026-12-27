import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useLanguage } from '../context/useLanguage';

const BLOGS_FAQ_DATA = {
  hi: {
    blogsBadge: 'आध्यात्मिक ज्ञान एवं पूजा लेख',
    blogsHeadingStart: 'वैदिक ',
    blogsHeadingHighlight: 'पूजा मार्गदर्शन',
    consultLink: 'आचार्य जी से परामर्श लें →',
    faqBadge: 'अक्सर पूछे जाने वाले प्रश्न (FAQ)',
    faqHeadingStart: 'भक्तों के ',
    faqHeadingHighlight: 'सामान्य प्रश्न',
    blogs: [
      {
        id: 'blog-vastu',
        tag: 'वास्तु एवं गृहप्रवेश',
        title: 'नए घर में गृहप्रवेश और वास्तु शांति क्यों आवश्यक है?',
        excerpt:
          'नए घर में प्रवेश से पहले वास्तु पुरुष पूजन, द्वार पर आम का तोरण, कलश स्थापना और दूध उबालने की वैदिक परंपरा से नकारात्मक ऊर्जा दूर होकर सुख-समृद्धि का वास होता है।',
        readTime: '3 मिनट पढ़ें',
      },
      {
        id: 'blog-kaalsarp',
        tag: 'दोष निवारण',
        title: 'कालसर्प दोष के लक्षण और सरल वैदिक उपाय',
        excerpt:
          'यदि मेहनत के बावजूद कार्यों में बार-बार रुकावट आ रही हो, विवाह या व्यापार में बाधा हो, तो कुंडली में राहु-केतु स्थिति की जांच कर कालसर्प शांति कराना लाभकारी होता है।',
        readTime: '4 मिनट पढ़ें',
      },
      {
        id: 'blog-mahamrityunjay',
        tag: 'महामृत्युंजय अनुष्ठान',
        title: 'सवा लाख महामृत्युंजय जाप के नियम एवं स्वास्थ्य लाभ',
        excerpt:
          'शुद्ध आचरण, संकल्प और शिव अभिषेक के साथ 1,25,000 महामृत्युंजय मंत्र जाप व दशांश हवन से गंभीर रोगों, भय और मानसिक अशांति से अद्भुत रक्षा होती है।',
        readTime: '4 मिनट पढ़ें',
      },
    ],
    faqs: [
      {
        q: 'क्या पूजा की सामग्री (Samagri) हमें स्वयं लानी होगी या पंडित जी लाएंगे?',
        a: 'दोनों विकल्प उपलब्ध हैं। आप प्रत्येक पूजा कार्ड पर क्लिक करके पूरी सामग्री सूची (Pooja Material List) देख सकते हैं, या बुकिंग के समय कह सकते हैं—हम शुद्ध व ताजी संपूर्ण पूजा सामग्री स्वयं लेकर आएंगे।',
      },
      {
        q: 'क्या आप भायन्दर पूर्व के अलावा पूरे मुंबई में पूजा करने आते हैं?',
        a: 'जी हाँ। हमारा मुख्य केंद्र 302 ए, नीलकंठ अपार्टमेंट, भायन्दर पूर्व (मुंबई 401105) में है, और हम मीरा-भायन्दर, बोरीवली, कांदिवली, मलाड, अंधेरी, दादर, ठाणे, नवी मुंबई और दक्षिण मुंबई में भी गृह पूजा हेतु पधारते हैं।',
      },
      {
        q: 'पूजा के लिए शुभ मुहूर्त या कुंडली कैसे दिखवाएं?',
        a: 'आप सीधे +91 99873 46651 पर कॉल या व्हाट्सएप कर सकते हैं। पं. बृजेन्द्र चतुर्वेदी जी आपकी जन्मतिथि, समय और स्थान देखकर निःशुल्क शुभ मुहूर्त एवं पूजा परामर्श प्रदान करते हैं।',
      },
      {
        q: 'सवा लाख महामृत्युंजय अनुष्ठान या भागवत कथा में कितने दिन और कितने पंडित लगते हैं?',
        a: 'सवा लाख महामृत्युंजय अनुष्ठान सामान्यतः 3 से 5 दिनों में 3 से 5 वैदिक ब्राह्मणों द्वारा संपन्न होता है। श्रीमद्भागवत कथा 7 दिवसीय होती है और अखंड रामायण पाठ 24 घंटे में पूर्ण होता है।',
      },
    ],
  },
  mr: {
    blogsBadge: 'आध्यात्मिक ज्ञान व पूजा लेख',
    blogsHeadingStart: 'वैदिक ',
    blogsHeadingHighlight: 'पूजा मार्गदर्शन',
    consultLink: 'आचार्य जींशी सल्लामसलत करा →',
    faqBadge: 'नेहमी विचारले जाणारे प्रश्न (FAQ)',
    faqHeadingStart: 'भक्तांचे ',
    faqHeadingHighlight: 'सामान्य प्रश्न',
    blogs: [
      {
        id: 'blog-vastu',
        tag: 'वास्तू व गृहप्रवेश',
        title: 'नवीन घरात गृहप्रवेश आणि वास्तुशांती का आवश्यक आहे?',
        excerpt:
          'नवीन घरात प्रवेशापूर्वी वास्तुपुरुष पूजन, दारावर आंब्याचे तोरण, कलश स्थापना व दूध उतू घालवण्याच्या वैदिक परंपरेमुळे नकारात्मक ऊर्जा दूर होऊन सुख-समृद्धी नांदते.',
        readTime: '3 मिनिटे वाचा',
      },
      {
        id: 'blog-kaalsarp',
        tag: 'दोष निवारण',
        title: 'कालसर्प दोषाची लक्षणे व सोपे वैदिक उपाय',
        excerpt:
          'मेहनत करूनही कामात वारंवार अडथळे येत असतील, विवाह किंवा व्यवसायात अडचण असेल, तर कुंडलीतील राहू-केतूची स्थिती पाहून कालसर्प शांती करणे लाभदायी ठरते.',
        readTime: '4 मिनिटे वाचा',
      },
      {
        id: 'blog-mahamrityunjay',
        tag: 'महामृत्युंजय अनुष्ठान',
        title: 'सव्वा लाख महामृत्युंजय जपाचे नियम व आरोग्य लाभ',
        excerpt:
          'शुद्ध आचरण, संकल्प आणि शिव अभिषेकासह 1,25,000 महामृत्युंजय मंत्र जप व दशांश हवनामुळे गंभीर आजार, भय व मानसिक अशांतीपासून रक्षण होते.',
        readTime: '4 मिनिटे वाचा',
      },
    ],
    faqs: [
      {
        q: 'पूजेचे साहित्य (Samagri) आम्हाला स्वतः आणावे लागेल का गुरुजी आणतील?',
        a: 'दोन्ही पर्याय उपलब्ध आहेत. तुम्ही प्रत्येक पूजा कार्डवर क्लिक करून संपूर्ण साहित्य यादी पाहू शकता, किंवा बुकिंगच्या वेळी सांगू शकता—आम्ही शुद्ध व ताजे संपूर्ण पूजा साहित्य स्वतः घेऊन येऊ.',
      },
      {
        q: 'तुम्ही भाईंदर पूर्वेव्यतिरिक्त संपूर्ण मुंबईत पूजा करण्यासाठी येता का?',
        a: 'होय नक्कीच. आमचे मुख्य केंद्र 302 ए, नीळकंठ अपार्टमेंट, भाईंदर पूर्व (मुंबई 401105) येथे आहे, आणि आम्ही मीरा-भाईंदर, बोरिवली, कांदिवली, मालाड, अंधेरी, दादर, ठाणे, नवी मुंबई तसेच दक्षिण मुंबईतही गृहपूजेसाठी येतो.',
      },
      {
        q: 'पूजेसाठी शुभ मुहूर्त किंवा कुंडली कशी तपासून घ्यावी?',
        a: 'तुम्ही थेट +91 99873 46651 वर कॉल किंवा व्हॉट्सॲप करू शकता. पं. बृजेन्द्र चतुर्वेदी जी तुमची जन्मतारीख, वेळ व ठिकाण पाहून मोफत शुभ मुहूर्त व पूजा मार्गदर्शन करतात.',
      },
      {
        q: 'सव्वा लाख महामृत्युंजय अनुष्ठान किंवा भागवत कथेसाठी किती दिवस आणि किती गुरुजी लागतात?',
        a: 'सव्वा लाख महामृत्युंजय अनुष्ठान साधारणतः 3 ते 5 दिवसांत 3 ते 5 वैदिक ब्राह्मणांद्वारे पूर्ण होते. श्रीमद्भागवत कथा 7 दिवसांची असते आणि अखंड रामायण पारायण 24 तासांत पूर्ण होते.',
      },
    ],
  },
  en: {
    blogsBadge: 'Spiritual Knowledge & Ritual Guides',
    blogsHeadingStart: 'Vedic ',
    blogsHeadingHighlight: 'Pooja Guidance',
    consultLink: 'Consult Acharya Ji →',
    faqBadge: 'Frequently Asked Questions (FAQ)',
    faqHeadingStart: 'Common ',
    faqHeadingHighlight: 'Devotee Questions',
    blogs: [
      {
        id: 'blog-vastu',
        tag: 'Vastu & Griha Pravesh',
        title: 'Why are Griha Pravesh and Vastu Shanti essential for a new home?',
        excerpt:
          'Performing Vastu Purush Puja, tying a mango-leaf Toran, Kalash Sthapana, and the traditional milk-boiling ritual clears subtle negativity and invites lasting harmony.',
        readTime: '3 min read',
      },
      {
        id: 'blog-kaalsarp',
        tag: 'Dosh Nivaran',
        title: 'Signs of Kaal Sarp Dosh and Effective Vedic Remedies',
        excerpt:
          'If persistent hurdles affect career, marriage, or business despite hard work, analyzing Rahu-Ketu placement and performing Kaal Sarp Shanti helps restore balance.',
        readTime: '4 min read',
      },
      {
        id: 'blog-mahamrityunjay',
        tag: 'Mahamrityunjay Jaap',
        title: 'Rules and Health Benefits of Sawa Lakh Mahamrityunjay Jaap',
        excerpt:
          'Chanting 1,25,000 Mahamrityunjay mantras with proper Sankalp, Shiva Abhishek, and Dashansh Havan strengthens vitality and brings profound protection from fear.',
        readTime: '4 min read',
      },
    ],
    faqs: [
      {
        q: 'Do we need to arrange Pooja Samagri ourselves or can Pandit Ji bring it?',
        a: 'Both options are available. You can view and copy the complete Samagri checklist on any pooja card, or request us during booking to bring fresh, pure samagri directly to your home.',
      },
      {
        q: 'Do you conduct poojas across Mumbai outside Bhayandar East?',
        a: 'Yes. While our base is at 302 A, Neelkanth Apt, Bhayandar East (Mumbai 401105), we travel across Mira-Bhayandar, Borivali, Kandivali, Malad, Andheri, Dadar, Thane, Navi Mumbai, and South Mumbai.',
      },
      {
        q: 'How can I check an auspicious Muhurat or Kundli before booking?',
        a: 'You can call or WhatsApp +91 99873 46651 directly. Pt. Brijendra Chaturvedi Ji reviews your birth date, time, and place to provide free Muhurat and ritual guidance.',
      },
      {
        q: 'How many days and Pandits are required for Sawa Lakh Mahamrityunjay or Bhagwat Katha?',
        a: 'Sawa Lakh Mahamrityunjay Anushthan typically runs 3–5 days with 3–5 Vedic Pandits. Shrimad Bhagwat Katha is a 7-day Saptah, while Akhand Ramayan Parayan runs continuously for 24 hours.',
      },
    ],
  },
};

export default function BlogsAndFaq({ onNavigate }) {
  const { lang } = useLanguage();
  const t = BLOGS_FAQ_DATA[lang];
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section id="blogs-faq" className="py-16 sm:py-24 bg-[#FFF9F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-2xl mx-auto mb-10"
          >
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-xs font-bold mb-3 font-devanagari">
              {t.blogsBadge}
            </span>
            <h2 className="font-devanagari text-3xl sm:text-4xl font-extrabold text-[#4A1010]">
              {t.blogsHeadingStart}
              <span className="text-[#C2410C]">{t.blogsHeadingHighlight}</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {t.blogs.map((b, idx) => (
              <motion.article
                key={b.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                className="bg-white hover:bg-gradient-to-br hover:from-[#FFF5E4] hover:to-[#FDE7C6] rounded-3xl p-6 border border-amber-200 hover:border-orange-400 shadow-sm hover:shadow-xl hover:shadow-orange-600/15 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs mb-3">
                    <span className="px-3 py-1 rounded-full bg-orange-50 text-orange-800 font-semibold font-devanagari border border-orange-200">
                      {b.tag}
                    </span>
                    <span className="text-amber-800/70 font-devanagari">{b.readTime}</span>
                  </div>
                  <h3 className="font-devanagari text-xl font-extrabold text-[#4A1010] leading-snug mb-3">
                    {b.title}
                  </h3>
                  <p className="font-devanagari text-sm text-[#5C3A28] leading-relaxed">
                    {b.excerpt}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-amber-100">
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="text-xs font-devanagari font-bold text-[#C2410C] hover:text-[#7C2D12] cursor-pointer"
                  >
                    {t.consultLink}
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10"
          >
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-xs font-bold mb-3 font-devanagari">
              {t.faqBadge}
            </span>
            <h2 className="font-devanagari text-3xl font-extrabold text-[#4A1010]">
              {t.faqHeadingStart}
              <span className="text-[#C2410C]">{t.faqHeadingHighlight}</span>
            </h2>
          </motion.div>

          <div className="space-y-3">
            {t.faqs.map((f, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-amber-200 overflow-hidden shadow-xs"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-devanagari font-bold text-[#4A1010] hover:bg-amber-50/70 transition-colors cursor-pointer"
                  >
                    <span className="text-sm sm:text-base">{f.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-orange-600 shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-4 pt-1 font-devanagari text-sm text-[#5C3A28] leading-relaxed border-t border-amber-100">
                          {f.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
