import { useState, useEffect, useCallback } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import HomeHighlights from './components/HomeHighlights';
import PoojaCatalog from './components/PoojaCatalog';
import AboutPandit from './components/AboutPandit';
import SamagriOverview from './components/SamagriOverview';
import BlogsAndFaq from './components/BlogsAndFaq';
import ReviewsPage from './components/ReviewsPage';
import ContactPage from './components/ContactPage';
import Footer from './components/Footer';
import PoojaDetailModal from './components/PoojaDetailModal';
import SplashScreen from './components/SplashScreen';
import FluteMusicPlayer from './components/FluteMusicPlayer';
import { fluteEngine } from './utils/fluteAudioEngine';
import { useLanguage } from './context/useLanguage';

const POOJA_LIST = [
  {
    id: 'ganesh-puja',
    category: 'griha-vastu',
    image: '/images/ganesh-satyanarayan.jpg',
    mantra: 'ॐ गं गणपतये नमः । वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ॥',
    hi: {
      title: 'श्रीगणेश पूजा',
      subtitle: 'विघ्नहर्ता श्री गणेश स्थापना, अथर्वशीर्ष पाठ एवं मोदक हवन',
      duration: '1.5 – 2 घंटे',
      panditsCount: '1 – 2 वैदिक आचार्य',
      description:
        'किसी भी शुभ कार्य, नए व्यवसाय, दुकान, ऑफिस या घर में सुख-समृद्धि के आगमन से पूर्व प्रथम पूज्य भगवान श्री गणेश की विधिवत पूजा अत्यंत आवश्यक मानी जाती है। वैदिक मंत्रोच्चार, गणेश अथर्वशीर्ष एवं दूर्वा अर्पण के साथ विघ्नहर्ता की कृपा प्राप्त होती है।',
      benefits: [
        'सभी कार्यों में आने वाले विघ्नों और बाधाओं का नाश',
        'नए व्यापार, नौकरी एवं शिक्षा में अपार सफलता',
        'परिवार में बुद्धि, विवेक, सुख और सकारात्मक ऊर्जा का संचार',
        'रिद्धि-सिद्धि के साथ धन-धान्य एवं समृद्धि की प्राप्ति',
      ],
      samagri: [
        'श्री गणेश मूर्ति / सुपारी गणपति',
        'दूर्वा की 21 गांठें व लाल पुष्प (जास्वंद)',
        'सिंदूर, हल्दी, कुमकुम, अबीर-गुलाल',
        'मोदक व लड्डू (21 या 11 नग प्रसाद)',
        'तांबे का कलश, आम के पत्ते, जटावाला नारियल',
        'शुद्ध देशी घी, दीपक, धूप, कपूर, पान-सुपारी',
        'कलावा (मौली), जनेऊ जोड़ा, अक्षत (साबुत चावल)',
      ],
      vidhiSteps: [
        'पवित्रीकरण, आचमन एवं शुभ संकल्प',
        'कलश स्थापना एवं गौरी-गणेश आवाहन',
        'षोडशोपचार पूजन, दूर्वा एवं सिंदूर अर्पण',
        'संकटनाशन गणेश स्तोत्र / अथर्वशीर्ष पाठ',
        'मोदक नैवेद्य, हवन एवं मंगल आरती',
      ],
    },
    mr: {
      title: 'श्रीगणेश पूजा',
      subtitle: 'विघ्नहर्ता श्री गणेश स्थापना, अथर्वशीर्ष पठण व मोदक हवन',
      duration: '1.5 – 2 तास',
      panditsCount: '1 – 2 वैदिक गुरुजी',
      description:
        'कोणत्याही शुभ कार्यापूर्वी, नवीन व्यवसाय, दुकान, ऑफिस किंवा घरात सुख-समृद्धीसाठी प्रथम पूज्य श्री गणेशाची शास्त्रोक्त पूजा अत्यंत महत्त्वाची मानली जाते. वैदिक मंत्रोच्चार, गणेश अथर्वशीर्ष आणि दुर्वा अर्पणाने विघ्नहर्त्याची कृपा प्राप्त होते.',
      benefits: [
        'सर्व कामांतील विघ्ने व अडथळ्यांचा नाश',
        'नवीन व्यवसाय, नोकरी व शिक्षणात उत्तम यश',
        'कुटुंबात बुद्धी, विवेक, सुख व सकारात्मक ऊर्जेचा संचार',
        'रिद्धी-सिद्धीसह धन-धान्य व समृद्धीची प्राप्ती',
      ],
      samagri: [
        'श्री गणेश मूर्ती / सुपारी गणपती',
        'दुर्वांच्या 21 जुड्या व लाल फुले (जास्वंद)',
        'शेंदूर, हळद, कुंकू, अबीर-गुलाल',
        'मोदक व लाडू (21 किंवा 11 नग नैवेद्य)',
        'तांब्याचा कलश, आंब्याची पाने, शेंडीचा नारळ',
        'शुद्ध गावरान तूप, दिवा, धूप, कापूर, विड्याची पाने व सुपारी',
        'रक्षासूत्र (मौली), जानवे जोड, अक्षता',
      ],
      vidhiSteps: [
        'पवित्रीकरण, आचमन व शुभ संकल्प',
        'कलश स्थापना व गौरी-गणेश आवाहन',
        'षोडशोपचार पूजन, दुर्वा व शेंदूर अर्पण',
        'संकटनाशन गणेश स्तोत्र / अथर्वशीर्ष पठण',
        'मोदक नैवेद्य, हवन व मंगल आरती',
      ],
    },
    en: {
      title: 'Shri Ganesh Puja',
      subtitle: 'Auspicious Ganesha Sthapana, Atharvashirsha recitation & Modak Havan',
      duration: '1.5 – 2 Hours',
      panditsCount: '1 – 2 Vedic Pandits',
      description:
        'Before beginning any auspicious venture, new business, office, or home ritual, worship of Lord Ganesha—the remover of obstacles—is essential. Performed with Vedic mantras, Ganapati Atharvashirsha, and Durva offerings for wisdom and success.',
      benefits: [
        'Removes obstacles and delays in personal and professional life',
        'Brings success in new business, career, and education',
        'Fills the home with wisdom, harmony, and positive energy',
        'Attracts abundance and blessings of Riddhi-Siddhi',
      ],
      samagri: [
        'Lord Ganesha idol or Supari Ganapati',
        '21 Durva grass knots and red hibiscus flowers',
        'Sindoor, turmeric (haldi), kumkum, abeer-gulal',
        'Modak and laddoo prasad (11 or 21 pieces)',
        'Copper Kalash, mango leaves, whole coconut with husk',
        'Pure cow ghee, brass diya, incense, camphor, betel leaves & nuts',
        'Sacred red thread (Kalava), Janeu pair, unbroken rice (Akshat)',
      ],
      vidhiSteps: [
        'Purification (Pavitrikaran), Achaman & auspicious Sankalp',
        'Kalash Sthapana & Gauri-Ganesh invocation',
        'Shodashopachar Puja with Durva & Sindoor offerings',
        'Sankatnashan Ganesh Stotra / Atharvashirsha chanting',
        'Modak Naivedya, Havan & auspicious Aarti',
      ],
    },
  },
  {
    id: 'satyanarayan-puja',
    category: 'griha-vastu',
    image: '/images/ganesh-satyanarayan.jpg',
    mantra: 'ॐ नमो भगवते वासुदेवाय । श्री सत्यनारायणाय नमः ॥',
    hi: {
      title: 'श्री सत्यनारायण पूजा',
      subtitle: 'पूर्णिमा, एकादशी एवं मांगलिक अवसरों पर संपूर्ण कथा व पूजन',
      duration: '2 – 2.5 घंटे',
      panditsCount: '1 वैदिक आचार्य',
      description:
        'भगवान श्री विष्णु के सत्य स्वरूप की आराधना के लिए श्री सत्यनारायण व्रत व कथा सर्वश्रेष्ठ मानी जाती है। गृह प्रवेश, विवाह के उपरांत, जन्मदिन, पूर्णिमा अथवा मनोकामना पूर्ति के लिए परिवार सहित यह कथा श्रवण अत्यंत फलदायी है।',
      benefits: [
        'परिवार में अखंड सुख, शांति और आपसी प्रेम की वृद्धि',
        'कठिन से कठिन संकटों और दरिद्रता से मुक्ति',
        'सत्य के मार्ग पर चलने की शक्ति और मनोकामना सिद्धि',
        'व्यापार व करियर में स्थिरता और यश की प्राप्ति',
      ],
      samagri: [
        'भगवान सत्यनारायण की प्रतिमा/चित्र एवं पीला वस्त्र',
        'चौकी, केले के चार खंभे (तोरण हेतु), आम के पत्ते',
        'पंचामृत (दूध, दही, घी, शहद, शक्कर)',
        'सपाद भक्ष्य प्रसाद (सूजी का हलवा / शीरा), पंचमेवा',
        'तुलसी दल, पीले पुष्प, कमलगट्टा, केसर',
        'शंख, घंटी, कलश, नारियल, पान-सुपारी, लौंग-इलायची',
        'कपूर, धूप, अगरबत्ती, रूई बत्ती, रोली, अक्षत',
      ],
      vidhiSteps: [
        'गणेश व नवग्रह पूजन तथा कलश स्थापना',
        'भगवान श्री सत्यनारायण का षोडशोपचार पूजन',
        'पांचों अध्यायों की विधिवत कथा का सस्वर पाठ',
        'तुलसी अर्पण, पंचामृत व शीरा प्रसाद भोग',
        'महाआरती, पुष्पांजलि एवं चरणामृत वितरण',
      ],
    },
    mr: {
      title: 'श्री सत्यनारायण पूजा',
      subtitle: 'पौर्णिमा, एकादशी व मंगल प्रसंगांनिमित्त संपूर्ण कथा व पूजन',
      duration: '2 – 2.5 तास',
      panditsCount: '1 वैदिक गुरुजी',
      description:
        'भगवान श्री विष्णूंच्या सत्य स्वरूपाच्या उपासनेसाठी श्री सत्यनारायण महापूजा व कथा सर्वश्रेष्ठ मानली जाते. गृहप्रवेश, लग्नानंतर, वाढदिवस, पौर्णिमा किंवा मनोकामना पूर्तीसाठी सहकुटुंब ही पूजा अत्यंत फलदायी ठरते.',
      benefits: [
        'कुटुंबात अखंड सुख, शांती व परस्पर प्रेमाची वाढ',
        'कठीण संकटांपासून व दारिद्र्यापासून मुक्ती',
        'सत्याच्या मार्गावर चालण्याची शक्ती व मनोकामना सिद्धी',
        'व्यवसाय व नोकरीत स्थैर्य आणि यशाची प्राप्ती',
      ],
      samagri: [
        'श्री सत्यनारायण प्रतिमा/फोटो व पिवळे वस्त्र',
        'चौरंग, केळीचे चार खांब (मखरसाठी), आंब्याची पाने',
        'पंचामृत (दूध, दही, तूप, मध, साखर)',
        'सपाद भक्ष्य प्रसाद (रव्याचा शिरा), पंचखाद्य / सुकामेवा',
        'तुळशीची पाने, पिवळी फुले, केशर',
        'शंख, घंटा, कलश, नारळ, विड्याची पाने-सुपारी, लवंग-वेलदोडे',
        'कापूर, धूप, उदबत्ती, कापसाची वात, हळद-कुंकू, अक्षता',
      ],
      vidhiSteps: [
        'गणेश व नवग्रह पूजन आणि कलश स्थापना',
        'श्री सत्यनारायणाचे षोडशोपचार पूजन',
        'पाचही अध्यायांचे सस्वर कथा वाचन',
        'तुळशी अर्पण, पंचामृत व शिरा प्रसाद नैवेद्य',
        'महाआरती, मंत्रपुष्पांजली व तीर्थप्रसाद वाटप',
      ],
    },
    en: {
      title: 'Shri Satyanarayan Puja',
      subtitle: 'Sacred Vishnu worship with 5 chapters of Katha, Panchamrit & Sheera prasad',
      duration: '2 – 2.5 Hours',
      panditsCount: '1 Vedic Pandit',
      description:
        'Worshipping Lord Vishnu in His Satyanarayan form through the five-chapter Katha brings truth, gratitude, and prosperity. Ideal for Purnima, Ekadashi, new home blessings, anniversaries, and family thanksgiving.',
      benefits: [
        'Strengthens family peace, unity, and harmony',
        'Relieves hardships, financial stress, and obstacles',
        'Fulfills heartfelt wishes with divine grace',
        'Brings stability and growth in career and business',
      ],
      samagri: [
        'Lord Satyanarayan idol/photo and yellow altar cloth',
        'Wooden chowki, 4 banana stems for mandap, mango leaves',
        'Panchamrit (milk, curd, ghee, honey, sugar)',
        'Sapad Bhakshya prasad (sooji halwa / sheera) & dry fruits',
        'Tulsi leaves, yellow flowers, saffron',
        'Conch, bell, Kalash, coconut, betel leaves, cloves & cardamom',
        'Camphor, incense, cotton wicks, kumkum, turmeric, akshat',
      ],
      vidhiSteps: [
        'Ganesh & Navagraha worship and Kalash Sthapana',
        'Shodashopachar Puja of Lord Satyanarayan',
        'Recitation of all 5 sacred Katha chapters',
        'Tulsi offering, Panchamrit & Sheera Bhog',
        'Maha Aarti, Pushpanjali & Prasad distribution',
      ],
    },
  },
  {
    id: 'rudrabhishek-mahamrityunjay',
    category: 'graha-shanti',
    image: '/images/rudrabhishek-shiva.jpg',
    mantra: 'ॐ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम् । उर्वारुकमिव बन्धनान्मृत्योर्मुक्षीय माऽमृतात् ॥',
    hi: {
      title: 'रुद्राभिषेक व महामृत्युंजय अनुष्ठान',
      subtitle: 'शुक्ल यजुर्वेदीय रुद्राष्टाध्यायी एवं सवा लाख महामृत्युंजय मंत्र जाप',
      duration: '3 घंटे (अभिषेक) / 3–5 दिन (सवा लाख जाप)',
      panditsCount: '2 – 5 वैदिक आचार्य',
      description:
        'भगवान शिव के प्रसन्नार्थ शुक्ल यजुर्वेद के रुद्राष्टाध्यायी मंत्रों द्वारा दूध, दही, घी, मधु, गन्ने के रस व गंगाजल से रुद्राभिषेक किया जाता है। गंभीर रोगों, अकाल मृत्यु भय और मानसिक अशांति के निवारण हेतु सवा लाख (1,25,000) महामृत्युंजय मंत्र अनुष्ठान अत्यंत चमत्कारी फल प्रदान करता है।',
      benefits: [
        'दीर्घकालिक रोगों से मुक्ति व उत्तम स्वास्थ्य एवं दीर्घायु की प्राप्ति',
        'अकाल मृत्यु के भय, दुर्घटना और नकारात्मक ऊर्जा से रक्षा',
        'पूर्व जन्म के कर्म दोषों एवं शनि-राहु पीड़ा का शमन',
        'घर में सकारात्मक ऊर्जा, मानसिक शांति और सौभाग्य का वास',
      ],
      samagri: [
        'पार्थिव शिवलिंग या नर्मदेश्वर शिवलिंग एवं श्रृंगी',
        'ताजा बेलपत्र (108 या 1008), धतूरा, आंकड़े के फूल, शमी पत्र',
        'शुद्ध गाय का दूध, दही, शहद, शक्कर, घी, गन्ने का रस, गंगाजल',
        'भस्म, सफेद चंदन, केसर, भांग, इत्र, अबीर',
        'रुद्राक्ष माला (जाप हेतु), सफेद वस्त्र, जनेऊ',
        'हवन सामग्री (समिधा, तिल, जौ, घी, कमलगट्टा, गुग्गुल)',
      ],
      vidhiSteps: [
        'संकल्प, गौरी-गणेश एवं वरुण कलश पूजन',
        'शिव आवाहन व पंचामृत-दुग्धाभिषेक (रुद्राष्टाध्यायी पाठ)',
        '1,25,000 महामृत्युंजय मंत्र जाप (निर्धारित दिवस अनुसार)',
        'दशांश हवन (समिधा व घृत आहुति द्वारा शुद्धिकरण)',
        'भस्म आरती, पूर्णाहुति व ब्राह्मण आशीर्वाद',
      ],
    },
    mr: {
      title: 'रुद्राभिषेक व महामृत्युंजय अनुष्ठान',
      subtitle: 'शुक्ल यजुर्वेदीय रुद्राष्टाध्यायी व सव्वा लाख महामृत्युंजय मंत्र जप',
      duration: '3 तास (अभिषेक) / 3–5 दिवस (सव्वा लाख जप)',
      panditsCount: '2 – 5 वैदिक गुरुजी',
      description:
        'भगवान शिवाच्या कृपेसाठी शुक्ल यजुर्वेदातील रुद्राष्टाध्यायी मंत्रांनी दूध, दही, तूप, मध, उसाचा रस व गंगाजलाने रुद्राभिषेक केला जातो. दीर्घ आजार, अपमृत्यूचे भय व मानसिक अशांती दूर करण्यासाठी सव्वा लाख (1,25,000) महामृत्युंजय अनुष्ठान अत्यंत प्रभावी मानले जाते.',
      benefits: [
        'दीर्घकालीन आजारांपासून मुक्ती व उत्तम आरोग्य आणि दीर्घायुष्य',
        'अपमृत्यूचे भय, अपघात व नकारात्मक ऊर्जेपासून संरक्षण',
        'पूर्वजन्मीचे कर्मदोष व शनि-राहू पीडेचे शमन',
        'घरात सकारात्मक ऊर्जा, मानसिक शांती व सौभाग्याचा वास',
      ],
      samagri: [
        'पार्थिव शिवलिंग किंवा नर्मदेश्वर शिवलिंग व अभिषेक पात्र (श्रृंगी)',
        'ताजी बेलपत्रे (108 किंवा 1008), धोतरा, रुईची फुले, शमीची पाने',
        'गायीचे शुद्ध दूध, दही, मध, साखर, तूप, उसाचा रस, गंगाजल',
        'भस्म, पांढरे चंदन, केशर, भांग, अत्तर, अबीर',
        'रुद्राक्ष माळ (जपासाठी), पांढरे वस्त्र, जानवे',
        'हवन साहित्य (समिधा, तीळ, जव, तूप, कमळगट्टा, गुग्गुळ)',
      ],
      vidhiSteps: [
        'संकल्प, गौरी-गणेश व वरुण कलश पूजन',
        'शिव आवाहन व पंचामृत-दुग्धाभिषेक (रुद्राष्टाध्यायी पठण)',
        '1,25,000 महामृत्युंजय मंत्र जप (नियोजित दिवसांनुसार)',
        'दशांश हवन (समिधा व घृत आहुतीद्वारे शुद्धीकरण)',
        'भस्म आरती, पूर्णाहुती व ब्राह्मण आशीर्वाद',
      ],
    },
    en: {
      title: 'Rudrabhishek & Mahamrityunjay Anushthan',
      subtitle: 'Shukla Yajurveda Rudrashtadhyayi & 1.25 Lakh Mahamrityunjay Mantra Jaap',
      duration: '3 Hours (Abhishek) / 3–5 Days (Sawa Lakh Jaap)',
      panditsCount: '2 – 5 Vedic Pandits',
      description:
        'Performed using sacred Rudrashtadhyayi hymns with offerings of milk, curd, ghee, honey, sugarcane juice, and Ganga water over the Shivling. For serious health recovery, longevity, and protection from fear, the Sawa Lakh (1,25,000) Mahamrityunjay Jaap yields profound peace and blessings.',
      benefits: [
        'Healing from chronic illness and blessing of longevity',
        'Protection from untimely fear, accidents, and negativity',
        'Pacifies karmic doshas and Saturn/Rahu planetary afflictions',
        'Fills the home with deep serenity and divine protection',
      ],
      samagri: [
        'Parthiv or Narmadeshwar Shivling with Abhishek Shringi',
        'Fresh Bilva leaves (108 or 1008), Datura, Ark flowers, Shami leaves',
        'Pure cow milk, curd, honey, sugar, ghee, sugarcane juice, Ganga Jal',
        'Sacred Bhasma, white sandalwood, saffron, attar, abeer',
        'Rudraksha mala for chanting, white cloth, Janeu',
        'Havan samagri (samidha wood, black sesame, barley, ghee, guggul)',
      ],
      vidhiSteps: [
        'Sankalp, Gauri-Ganesh & Varun Kalash Puja',
        'Shiva invocation & Panchamrit/Milk Rudrabhishek chanting',
        '1,25,000 Mahamrityunjay Mantra Jaap across scheduled days',
        'Dashansh Havan for purification',
        'Bhasma Aarti, Purnahuti & Vedic blessings',
      ],
    },
  },
  {
    id: 'vastu-grihapravesh',
    category: 'griha-vastu',
    image: '/images/vastu-grihapravesh.jpg',
    mantra: 'ॐ वास्तोष्पते प्रति जानीह्यस्मान् स्वावेशो अनमीवो भवा नः ॥',
    hi: {
      title: 'वास्तु पूजा व गृहप्रवेश',
      subtitle: 'नवीन आवास शुद्धि, वास्तु पुरुष पूजन, द्वार पूजा व नवग्रह हवन',
      duration: '3 – 4 घंटे',
      panditsCount: '2 वैदिक आचार्य',
      description:
        'नए घर, फ्लैट या प्रतिष्ठान में प्रवेश से पूर्व वास्तु दोष निवारण और सकारात्मक ऊर्जा के संचार हेतु वास्तु शांति एवं गृहप्रवेश पूजा की जाती है। इसमें द्वार पूजन, कलश प्रवेश, दूध उबालना, वास्तु मंडल पूजन और हवन शामिल होता है।',
      benefits: [
        'भवन के सभी वास्तु दोषों व दिशा जनित नकारात्मकता का निवारण',
        'नए घर में सुख, शांति, समृद्धि और आरोग्य का स्थायी वास',
        'परिवार के सदस्यों के बीच सौहार्द एवं आर्थिक उन्नति',
        'ईशान व ब्रह्मस्थान की दिव्य ऊर्जा का जाग्रत होना',
      ],
      samagri: [
        'तांबे का वास्तु पुरुष यंत्र, चांदी का सर्प व कछुआ',
        'आम के पत्तों का वंदनवार (तोरण), गेंदे के फूलों की माला',
        'नया मिट्टी या पीतल का पात्र (दूध उबालने हेतु), ताजा दूध',
        'नवधान्य (9 प्रकार के अनाज), पंचरत्न, हवन कुंड व आम की लकड़ी',
        'हल्दी, कुमकुम, गोमूत्र, गंगाजल, लाल कपड़ा, कलश व नारियल',
        'गाय का शुद्ध घी, जौ, काला तिल, हवन सामग्री, कपूर',
      ],
      vidhiSteps: [
        'मुख्य द्वार पूजन, स्वस्तिक व तोरण बंधन',
        'कलश सहित मंगल गृहप्रवेश व गौ-पूजन',
        'गणेश, पुण्याहवाचन, मातृका व वास्तु मंडल पूजन',
        'नवग्रह शांति व वास्तु शांति हवन, पूर्णाहुति',
        'दूध उबालना, महाआरती व प्रसाद वितरण',
      ],
    },
    mr: {
      title: 'वास्तू पूजा व गृहप्रवेश',
      subtitle: 'नवीन घर शुद्धी, वास्तु पुरुष पूजन, उंबरठा पूजा व नवग्रह हवन',
      duration: '3 – 4 तास',
      panditsCount: '2 वैदिक गुरुजी',
      description:
        'नवीन घर, फ्लॅट किंवा कार्यालयात प्रवेश करण्यापूर्वी वास्तुदोष निवारण व सकारात्मक ऊर्जेसाठी वास्तुशांती आणि गृहप्रवेश पूजा केली जाते. यामध्ये उंबरठा पूजन, कलश प्रवेश, दूध उतू घालवणे, वास्तुमंडल पूजन व हवन यांचा समावेश असतो.',
      benefits: [
        'वास्तूतील सर्व दोष व दिशांमधील नकारात्मकतेचे निवारण',
        'नवीन घरात सुख, शांती, समृद्धी व आरोग्याचा कायमचा वास',
        'कुटुंबातील सदस्यांमध्ये सलोखा व आर्थिक प्रगती',
        'ईशान्य व ब्रह्मस्थानातील दैवी ऊर्जेचे जागरण',
      ],
      samagri: [
        'तांब्याचे वास्तुपुरुष यंत्र, चांदीचा नाग व कासव',
        'आंब्याच्या पानांचे तोरण, झेंडूच्या फुलांच्या माळा',
        'नवीन मातीचे किंवा पितळेचे भांडे (दूध उतू घालवण्यासाठी), ताजे दूध',
        'नवधान्य (9 प्रकारचे धान्य), पंचरत्न, हवन कुंड व आंब्याची लाकडे',
        'हळद, कुंकू, गोमूत्र, गंगाजल, लाल कापड, कलश व नारळ',
        'गायीचे शुद्ध तूप, जव, काळे तीळ, हवन साहित्य, कापूर',
      ],
      vidhiSteps: [
        'मुख्य द्वार व उंबरठा पूजन, स्वस्तिक व तोरण बांधणे',
        'कलशासह मंगल गृहप्रवेश व गोपूजन',
        'गणेश, पुण्याहवाचन, मातृका व वास्तुमंडल पूजन',
        'नवग्रह शांती व वास्तुशांती हवन, पूर्णाहुती',
        'दूध उतू घालवणे, महाआरती व प्रसाद वाटप',
      ],
    },
    en: {
      title: 'Vastu Puja & Griha Pravesh',
      subtitle: 'New home purification, Vastu Purush Mandal, entrance ritual & Navagraha Havan',
      duration: '3 – 4 Hours',
      panditsCount: '2 Vedic Pandits',
      description:
        'Before moving into a new home, flat, or office, Vastu Shanti and Griha Pravesh purify the space and harmonize all directional energies. Includes main door Toran worship, Kalash entry, boiling milk ceremony, Vastu Mandal Puja, and Havan.',
      benefits: [
        'Neutralizes architectural Vastu doshas and negative energy',
        'Invites lasting peace, health, and prosperity into the new home',
        'Promotes family harmony and financial progress',
        'Awakens auspicious energy across Ishan and Brahmasthan zones',
      ],
      samagri: [
        'Copper Vastu Purush Yantra, silver serpent & tortoise',
        'Mango leaf doorway Toran, fresh marigold garlands',
        'New earthen/brass vessel for boiling milk, fresh milk',
        'Navadhanya (9 grains), Pancharatna, Havan kund & mango wood',
        'Turmeric, kumkum, Gomutra, Ganga Jal, red cloth, Kalash & coconut',
        'Pure cow ghee, barley, black sesame, havan samagri, camphor',
      ],
      vidhiSteps: [
        'Main door worship, Swastik & Toran tying',
        'Auspicious Kalash entry into the home',
        'Ganesh, Punyahavachan, Matrika & Vastu Mandal Puja',
        'Navagraha & Vastu Shanti Havan with Purnahuti',
        'Milk boiling ritual, Maha Aarti & Prasad distribution',
      ],
    },
  },
  {
    id: 'kaal-sarp-puja',
    category: 'graha-shanti',
    image: '/images/rudrabhishek-shiva.jpg',
    mantra: 'ॐ नवकुलनागाय विद्महे विषदंताय धीमहि तन्नो सर्पः प्रचोदयात् ॥',
    hi: {
      title: 'कालसर्प दोष निवारण पूजा',
      subtitle: 'राहु-केतु शांति, नाग-नागिन पूजन एवं त्रिपिंडी/नवग्रह विधान',
      duration: '3 – 4 घंटे',
      panditsCount: '2 वैदिक आचार्य',
      description:
        'जन्म कुंडली में जब सभी सातों ग्रह राहु और केतु के मध्य आ जाते हैं, तब कालसर्प दोष बनता है। इसके कारण करियर में बाधा, विवाह में विलंब, व्यापार में हानि व मानसिक तनाव आता है। वैदिक विधि से राहु-केतु व नाग देवता के पूजन से इस दोष से पूर्ण मुक्ति मिलती है।',
      benefits: [
        'करियर, शिक्षा और व्यवसाय में आ रही बार-बार की रुकावटों का अंत',
        'विवाह में हो रहे विलंब व वैवाहिक जीवन के तनाव से मुक्ति',
        'राहु-केतु की महादशा व बुरे स्वप्नों से शांति',
        'कुंडली में ग्रहों का संतुलन और भाग्य में सकारात्मक परिवर्तन',
      ],
      samagri: [
        'चांदी या तांबे के नाग-नागिन का जोड़ा, राहु-केतु यंत्र',
        'काला तिल, उड़द की दाल, काला वस्त्र, कंबल (दान हेतु)',
        'सप्तधान्य, गोमेद एवं लहसुनिया प्रतीकात्मक द्रव्य',
        'दूध, पंचामृत, नारियल, बेलपत्र, धतूरा, सफेद फूल',
        'तांबे का कलश, हवन सामग्री, समिधा व घी',
      ],
      vidhiSteps: [
        'कुंडली विश्लेषण व विधिवत दोष निवारण संकल्प',
        'गणेश, मातृका एवं नवग्रह (विशेषतः राहु-केतु) पूजन',
        'अष्टकुल नाग देवता व नाग-नागिन जोड़े का अभिषेक',
        'राहु-केतु व महामृत्युंजय मंत्र हवन एवं पूर्णाहुति',
        'नाग विसर्जन, छायापात्र दान व शिव अभिषेक',
      ],
    },
    mr: {
      title: 'कालसर्प दोष निवारण पूजा',
      subtitle: 'राहू-केतू शांती, नाग-नागीण पूजन व नवग्रह विधान',
      duration: '3 – 4 तास',
      panditsCount: '2 वैदिक गुरुजी',
      description:
        'जन्मकुंडलीत जेव्हा सर्व सात ग्रह राहू आणि केतूच्या दरम्यान येतात, तेव्हा कालसर्प योग तयार होतो. यामुळे करिअरमधील अडथळे, विवाहास विलंब, व्यवसायातील नुकसान व मानसिक तणाव जाणवतो. वैदिक विधीने राहू-केतू व नागदेवतेचे पूजन केल्यास या दोषाचे पूर्ण निवारण होते.',
      benefits: [
        'करिअर, शिक्षण व व्यवसायात वारंवार येणारे अडथळे दूर होतात',
        'विवाहातील विलंब व वैवाहिक तणावातून मुक्ती मिळते',
        'राहू-केतू महादशा व वाईट स्वप्नांपासून शांती मिळते',
        'कुंडलीतील ग्रह संतुलित होऊन भाग्यात सकारात्मक बदल घडतात',
      ],
      samagri: [
        'चांदी किंवा तांब्याची नाग-नागीण जोडी, राहू-केतू यंत्र',
        'काळे तीळ, उडीद डाळ, काळे वस्त्र, घोंगडी/ब्लँकेट (दानासाठी)',
        'सप्तधान्य, गोमेद व लसण्या प्रतीकात्मक द्रव्य',
        'दूध, पंचामृत, नारळ, बेलपत्र, धोतरा, पांढरी फुले',
        'तांब्याचा कलश, हवन साहित्य, समिधा व तूप',
      ],
      vidhiSteps: [
        'कुंडली विश्लेषण व शास्त्रोक्त दोष निवारण संकल्प',
        'गणेश, मातृका व नवग्रह (विशेषतः राहू-केतू) पूजन',
        'अष्टकुल नागदेवता व नाग-नागीण जोडीचा अभिषेक',
        'राहू-केतू व महामृत्युंजय मंत्र हवन आणि पूर्णाहुती',
        'नाग विसर्जन, छायापात्र दान व शिव अभिषेक',
      ],
    },
    en: {
      title: 'Kaal Sarp Dosh Nivaran Puja',
      subtitle: 'Rahu-Ketu Shanti, Nag-Nagin Pujan & Vedic planetary remedy',
      duration: '3 – 4 Hours',
      panditsCount: '2 Vedic Pandits',
      description:
        'When all seven planets fall between Rahu and Ketu in a birth chart, Kaal Sarp Dosh forms—often causing career delays, marriage hurdles, or financial instability. Authentic Rahu-Ketu and Ashtakul Nag worship pacifies these effects.',
      benefits: [
        'Clears recurring obstacles in career, education, and business',
        'Resolves delays in marriage and brings domestic peace',
        'Calms Rahu-Ketu dasha stress and disturbing dreams',
        'Restores planetary balance and invites steady growth',
      ],
      samagri: [
        'Silver or copper Nag-Nagin pair, Rahu-Ketu Yantra',
        'Black sesame, urad dal, black cloth, blanket for charity',
        'Seven grains (Saptadhanya), symbolic Gomed & Lehsuniya items',
        'Milk, Panchamrit, coconut, Bilva leaves, white flowers',
        'Copper Kalash, Havan samagri, samidha & cow ghee',
      ],
      vidhiSteps: [
        'Horoscope review & Dosh Nivaran Sankalp',
        'Ganesh, Matrika & Navagraha (Rahu-Ketu) worship',
        'Abhishek of Ashtakul Nag Devata & Nag-Nagin pair',
        'Rahu-Ketu & Mahamrityunjay Havan with Purnahuti',
        'Chhayapatra Daan & final Shiva Abhishek',
      ],
    },
  },
  {
    id: 'navchandi-shatchandi',
    category: 'katha-yagna',
    image: '/images/navchandi-havan.jpg',
    mantra: 'ॐ ऐं ह्रीं क्लीं चामुण्डायै विच्चे ॥ सर्वमंगल मांगल्ये शिवे सर्वार्थ साधिके ॥',
    hi: {
      title: 'नवचण्डी व शतचण्डी अनुष्ठान',
      subtitle: 'माँ दुर्गा सप्तशती के 9/100 पाठ, कन्या पूजन व महायज्ञ',
      duration: '1 दिन (नवचण्डी) / 3–5 दिन (शतचण्डी)',
      panditsCount: '3 – 11 वैदिक आचार्य',
      description:
        'माँ जगदम्बा की असीम कृपा, शत्रु भय निवारण, असाध्य संकटों से रक्षा तथा घर-परिवार में अखंड ऐश्वर्य हेतु दुर्गा सप्तशती के नवचण्डी (9 पाठ) एवं शतचण्डी (100 पाठ) महाअनुष्ठान वैदिक आचार्यों के समूह द्वारा संपन्न किए जाते हैं।',
      benefits: [
        'नकारात्मक शक्तियों, नजर दोष और शत्रु बाधा से पूर्ण सुरक्षा',
        'व्यापारिक मंदी दूर कर अपार धन, यश और विजय की प्राप्ति',
        'नवरात्रि एवं विशेष अवसरों पर कुलदेवी-माता रानी की कृपा',
        'परिवार में तेज, स्वास्थ्य, साहस और सौभाग्य की वृद्धि',
      ],
      samagri: [
        'माँ दुर्गा की प्रतिमा/फोटो, लाल चुनरी, सोलह श्रृंगार सामग्री',
        'अखंड ज्योति (घी व पीतल दीपक), लाल गुड़हल/गुलाब के पुष्प',
        'दुर्गा सप्तशती पुस्तक, पंचमेवा, अनार, नारियल (बलि हेतु)',
        'हवन हेतु आम, पलाश समिधा, गुग्गुल, लोबान, कमलगट्टा, खीर',
        'कन्या पूजन हेतु हलवा-पूड़ी, चुनरी एवं दक्षिणा सामग्री',
      ],
      vidhiSteps: [
        'कलश स्थापना, जवारे व अखंड ज्योति प्रज्वलन',
        'गणेश, षोडश मातृका व सप्तघृत मातृका पूजन',
        'कवच, अर्गला, कीलक सहित दुर्गा सप्तशती के 9/100 पाठ',
        'मधु-पायस (खीर) व आहुतियों के साथ दशांश चण्डी हवन',
        'नव-कन्या पूजन, भोज एवं महाआरती',
      ],
    },
    mr: {
      title: 'नवचण्डी व शतचण्डी अनुष्ठान',
      subtitle: 'दुर्गा सप्तशतीचे 9/100 पाठ, कुमारिका पूजन व महायज्ञ',
      duration: '1 दिवस (नवचण्डी) / 3–5 दिवस (शतचण्डी)',
      panditsCount: '3 – 11 वैदिक गुरुजी',
      description:
        'आई जगदंबेची असीम कृपा, शत्रू भय निवारण, कठीण संकटांपासून रक्षण व कुटुंबातील अखंड ऐश्वर्यासाठी दुर्गा सप्तशतीचे नवचण्डी (9 पाठ) आणि शतचण्डी (100 पाठ) महाअनुष्ठान वैदिक आचार्यांच्या समूहाद्वारे केले जाते.',
      benefits: [
        'नकारात्मक शक्ती, दृष्ट व शत्रू बाधेपासून पूर्ण संरक्षण',
        'व्यवसायातील मंदी दूर होऊन धन, यश व विजयाची प्राप्ती',
        'नवरात्री व विशेष प्रसंगी कुलदेवीची कृपा',
        'कुटुंबात तेज, आरोग्य, धैर्य व सौभाग्याची वृद्धी',
      ],
      samagri: [
        'माता दुर्गा मूर्ती/फोटो, लाल ओटी व सौभाग्य अलंकार',
        'अखंड नंदादीप (तूप व पितळी दिवा), लाल जास्वंद/गुलाबाची फुले',
        'दुर्गा सप्तशती पोथी, सुकामेवा, डाळिंब, नारळ',
        'हवनासाठी आंबा व पळसाच्या समिधा, गुग्गुळ, धूप, कमळगट्टा, खीर',
        'कुमारिका पूजनासाठी गोड नैवेद्य, ओटी व दक्षिणा साहित्य',
      ],
      vidhiSteps: [
        'कलश स्थापना, घटस्थापना व अखंड दीप प्रज्वलन',
        'गणेश, षोडश मातृका व सप्तघृत मातृका पूजन',
        'कवच, अर्गला, कीलकासह दुर्गा सप्तशतीचे 9/100 पाठ',
        'खीर व समिधा आहुतींसह दशांश चण्डी हवन',
        'नव-कुमारिका पूजन, भोजन व महाआरती',
      ],
    },
    en: {
      title: 'Navchandi & Shatchandi Anushthan',
      subtitle: 'Grand Shakti Yagna with 9 or 100 Durga Saptashati recitations & Kanya Pujan',
      duration: '1 Day (Navchandi) / 3–5 Days (Shatchandi)',
      panditsCount: '3 – 11 Vedic Pandits',
      description:
        'Dedicated to Goddess Durga for supreme protection, victory over obstacles, and prosperity. Groups of learned Vedic priests perform 9 (Navchandi) or 100 (Shatchandi) recitations of Durga Saptashati followed by sacred Dashansh Havan and Kanya Pujan.',
      benefits: [
        'Shields family from negativity and hidden obstacles',
        'Revives business momentum and attracts prosperity',
        'Invokes Kuldevi blessings during Navratri and sacred occasions',
        'Builds courage, vitality, and harmony at home',
      ],
      samagri: [
        'Goddess Durga idol/photo, red chunri, Shringar items',
        'Akhand Jyoti lamp with ghee, red hibiscus & rose garlands',
        'Durga Saptashati scripture, dry fruits, pomegranate, coconuts',
        'Mango & Palash samidha, guggul, loban, lotus seeds, kheer for Havan',
        'Kanya Pujan prasad (halwa-puri) & dakshina items',
      ],
      vidhiSteps: [
        'Kalash Sthapana & Akhand Jyoti lighting',
        'Ganesh, Shodash Matrika & Saptaghrit Matrika Puja',
        '9 or 100 Durga Saptashati paths with Kavach, Argala & Keelak',
        'Dashansh Chandi Havan with sacred kheer offerings',
        'Nav-Kanya Pujan, Bhoj & Maha Aarti',
      ],
    },
  },
  {
    id: 'griha-shanti-navagraha',
    category: 'graha-shanti',
    image: '/images/vastu-grihapravesh.jpg',
    mantra: 'ॐ ब्रह्मामुरारिस्त्रिपुरान्तकारी भानुः शशी भूमिसुतो बुधश्च ॥',
    hi: {
      title: 'गृहशांति व नवग्रह पूजा',
      subtitle: 'नवग्रह मंडल पूजन, ग्रह पीड़ा शमन व पारिवारिक सुख-शांति हवन',
      duration: '2.5 – 3 घंटे',
      panditsCount: '1 – 2 वैदिक आचार्य',
      description:
        'घर में अकारण कलह, मानसिक तनाव, बीमारियां या ग्रहों की प्रतिकूल दशा (सूर्य, चंद्र, मंगल, बुध, गुरु, शुक्र, शनि, राहु, केतु) चल रही हो, तो गृहशांति एवं नवग्रह हवन कराना सर्वोत्तम उपाय है।',
      benefits: [
        'नौ ग्रहों के अशुभ प्रभाव को शांत कर शुभ फल में वृद्धि',
        'परिवार में कलह की समाप्ति और शांतिपूर्ण वातावरण',
        'बच्चों की पढ़ाई व युवाओं के रोजगार में आने वाली अड़चनें दूर',
        'नए संवत्सर या जन्म नक्षत्र शांति हेतु अत्यंत लाभकारी',
      ],
      samagri: [
        'नवग्रह मंडल व नौ रंगों के छोटे वस्त्र',
        'नवग्रह समिधा (आक, पलाश, खैर, अपामार्ग, पीपल, गूलर, शमी, दूर्वा, कुश)',
        'नवधान्य (गेहूं, चावल, मूंग, चना, जौ, तिल, उड़द आदि)',
        'पंचामृत, शहद, शुद्ध घी, लाल-पीला-सफेद पुष्प',
        'कलश, नारियल, हल्दी, रोली, मौली, हवन कुंड',
      ],
      vidhiSteps: [
        'संकल्प, स्वस्तिवाचन एवं गणेश-गौरी पूजन',
        'नवग्रह मंडल स्थापना व प्रत्येक ग्रह का मंत्रोच्चार पूजन',
        'नवग्रह मंत्र जाप व नौ समिधाओं से हवन',
        'पूर्णाहुति, ग्रह दान व आरती',
      ],
    },
    mr: {
      title: 'गृहशांती व नवग्रह पूजा',
      subtitle: 'नवग्रह मंडल पूजन, ग्रहपीडा शमन व कौटुंबिक सुख-शांती हवन',
      duration: '2.5 – 3 तास',
      panditsCount: '1 – 2 वैदिक गुरुजी',
      description:
        'घरात विनाकारण कलह, मानसिक तणाव, आजारपण किंवा ग्रहांची प्रतिकूल दशा (सूर्य, चंद्र, मंगळ, बुध, गुरू, शुक्र, शनि, राहू, केतू) सुरू असल्यास गृहशांती व नवग्रह हवन करणे हा सर्वोत्तम उपाय आहे.',
      benefits: [
        'नऊ ग्रहांचा अशुभ प्रभाव शांत होऊन शुभ फळात वाढ होते',
        'कुटुंबातील कलह संपून शांत व आनंदी वातावरण निर्माण होते',
        'मुलांचे शिक्षण व तरुणांच्या नोकरी-व्यवसायातील अडथळे दूर होतात',
        'नवीन वर्ष किंवा जनन नक्षत्र शांतीसाठी अत्यंत उपयुक्त',
      ],
      samagri: [
        'नवग्रह मंडल व नऊ रंगांची छोटी वस्त्रे',
        'नवग्रह समिधा (रुई, पळस, खैर, आघाडा, पिंपळ, उंबर, शमी, दुर्वा, दर्भ)',
        'नवधान्य (गहू, तांदूळ, मूग, हरभरा, जव, तीळ, उडीद इ.)',
        'पंचामृत, मध, शुद्ध तूप, लाल-पिवळी-पांढरी फुले',
        'कलश, नारळ, हळद, कुंकू, मौली, हवन कुंड',
      ],
      vidhiSteps: [
        'संकल्प, स्वस्तिवाचन व गणेश-गौरी पूजन',
        'नवग्रह मंडल स्थापना व प्रत्येक ग्रहाचे मंत्रोच्चार पूजन',
        'नवग्रह मंत्र जप व नऊ समिधांद्वारे हवन',
        'पूर्णाहुती, ग्रह दान व आरती',
      ],
    },
    en: {
      title: 'Griha Shanti & Navagraha Puja',
      subtitle: 'Navagraha Mandal worship, planetary pacification & peace Havan',
      duration: '2.5 – 3 Hours',
      panditsCount: '1 – 2 Vedic Pandits',
      description:
        'Ideal when facing unexplained stress, domestic disharmony, health worries, or adverse planetary periods (Sun, Moon, Mars, Mercury, Jupiter, Venus, Saturn, Rahu, Ketu). Invokes balance and serenity across the household.',
      benefits: [
        'Pacifies unfavorable planetary periods across all nine Grahas',
        'Restores peace and warmth within the family',
        'Supports children’s education and career clarity',
        'Auspicious for birth nakshatra shanti and new beginnings',
      ],
      samagri: [
        'Navagraha Mandal cloth & nine colored mini cloths',
        '9 sacred Navagraha woods (Ark, Palash, Khair, Pipal, Shami, Durva, Kusha)',
        'Navadhanya (9 grains: wheat, rice, moong, chana, barley, sesame, urad)',
        'Panchamrit, honey, pure ghee, red, yellow & white flowers',
        'Kalash, coconut, turmeric, kumkum, sacred thread, Havan kund',
      ],
      vidhiSteps: [
        'Sankalp, Swastivachan & Ganesh-Gauri worship',
        'Navagraha Mandal setup & mantra invocation of each planet',
        'Navagraha Jaap & Havan with 9 sacred woods',
        'Purnahuti, Graha Daan & Aarti',
      ],
    },
  },
  {
    id: 'bhagwat-katha',
    category: 'katha-yagna',
    image: '/images/katha-vivah.jpg',
    mantra: 'ॐ नमो भगवते वासुदेवाय । कृष्णाय वासुदेवाय हरये परमात्मने ॥',
    hi: {
      title: 'श्रीमद्भागवत पारायण व कथा',
      subtitle: 'सप्ताह ज्ञान यज्ञ (7 दिवसीय कथा) एवं मूल पारायण पाठ',
      duration: '7 दिन (सप्ताह)',
      panditsCount: '1 कथा व्यास + 2–5 पारायण आचार्य',
      description:
        'कलयुग में मोक्षदायिनी और पितरों के उद्धार के लिए श्रीमद्भागवत महापुराण की सप्ताह कथा व पारायण से बढ़कर कोई अनुष्ठान नहीं। प्रह्लाद चरित्र, श्रीकृष्ण जन्मोत्सव, गोवर्धन पूजा और सुदामा चरित्र सहित संगीतमय कथा का आयोजन किया जाता है।',
      benefits: [
        'सात पीढ़ियों के पितरों का उद्धार एवं पितृ दोष से मुक्ति',
        'भक्त के हृदय में श्रीकृष्ण भक्ति, ज्ञान और वैराग्य का उदय',
        'घर व समाज में पवित्रता, धर्म और सद्भाव का विस्तार',
        'समस्त पापों का क्षय और मोक्ष की प्राप्ति',
      ],
      samagri: [
        'श्रीमद्भागवत महापुराण ग्रंथ व सजा हुआ व्यास पीठ',
        'कलश शोभायात्रा हेतु कलश, पीले वस्त्र, नारियल',
        'ठाकुरजी (बालगोपाल) व राधा-कृष्ण प्रतिमा, झूला',
        'तुलसी माला, पीताम्बरी वस्त्र, माखन-मिश्री, छप्पन भोग',
        'दशांश हवन सामग्री, घी, फल, फूल मालाएं, कपूर',
      ],
      vidhiSteps: [
        'प्रथम दिवस भव्य कलश यात्रा एवं भागवत माहात्म्य',
        'दैनिक मूल पारायण पाठ व अपराह्न संगीतमय कथा',
        'श्रीकृष्ण जन्म (नंदोत्सव), गोवर्धन व रुक्मिणी विवाह उत्सव',
        'सप्तम दिवस सुदामा चरित्र, गीता सार व व्यास पूजन',
        'पूर्णाहुति हवन एवं विशाल भंडारा/प्रसाद',
      ],
    },
    mr: {
      title: 'श्रीमद्भागवत पारायण व कथा',
      subtitle: 'सप्ताह ज्ञान यज्ञ (7 दिवसीय कथा) व मूळ पारायण पाठ',
      duration: '7 दिवस (सप्ताह)',
      panditsCount: '1 कथा व्यास + 2–5 पारायण गुरुजी',
      description:
        'कलियुगात मोक्षदायिनी व पितरांच्या उद्धारासाठी श्रीमद्भागवत महापुराणाच्या सप्ताह कथेइतके श्रेष्ठ अनुष्ठान नाही. प्रल्हाद चरित्र, श्रीकृष्ण जन्मोत्सव, गोवर्धन पूजा व सुदामा चरित्रासह संगीतमय कथेचे आयोजन केले जाते.',
      benefits: [
        'सात पिढ्यांतील पितरांचा उद्धार व पितृदोषापासून मुक्ती',
        'भक्तांच्या हृदयात श्रीकृष्ण भक्ती, ज्ञान व सद्गुणांचा उदय',
        'घर व समाजात पवित्रता, धर्म व सद्भावनेचा प्रसार',
        'सर्व पापांचा नाश व मोक्षाची प्राप्ती',
      ],
      samagri: [
        'श्रीमद्भागवत महापुराण ग्रंथ व सजवलेले व्यासपीठ',
        'कलश शोभायात्रेसाठी कलश, पिवळी वस्त्रे, नारळ',
        'बाळकृष्ण व राधा-कृष्ण मूर्ती, पाळणा',
        'तुळशी माळ, पितांबरी वस्त्र, लोणी-साखर, छप्पन भोग',
        'दशांश हवन साहित्य, तूप, फळे, फुलांच्या माळा, कापूर',
      ],
      vidhiSteps: [
        'प्रथम दिवशी भव्य कलश यात्रा व भागवत माहात्म्य',
        'दररोज मूळ पारायण पाठ व दुपारी संगीतमय कथा',
        'श्रीकृष्ण जन्म (नंदोत्सव), गोवर्धन व रुक्मिणी विवाह उत्सव',
        'सातव्या दिवशी सुदामा चरित्र, गीता सार व व्यास पूजन',
        'पूर्णाहुती हवन व महाप्रसाद',
      ],
    },
    en: {
      title: 'Shrimad Bhagwat Parayan & Katha',
      subtitle: '7-day Saptah Gyan Yagna & Mool Parayan with devotional musical narration',
      duration: '7 Days (Saptah)',
      panditsCount: '1 Katha Vyas + 2–5 Parayan Acharyas',
      description:
        'The supreme 7-day devotional narration of Shrimad Bhagwat Mahapuran for spiritual upliftment and ancestral liberation (Pitra Mukti). Celebrates Prahlad Charitra, Shri Krishna Janmotsav, Govardhan Puja, Rukmini Vivah, and Sudama Charitra.',
      benefits: [
        'Liberates ancestors across generations and relieves Pitra Dosh',
        'Awakens devotion, wisdom, and peace in every listener',
        'Spreads sanctity and harmony across family and community',
        'Brings spiritual fulfillment and eternal blessings',
      ],
      samagri: [
        'Shrimad Bhagwat Mahapuran scripture & decorated Vyas Peeth',
        'Kalash Shobha Yatra pots, yellow garments, coconuts',
        'Bal Gopal & Radha-Krishna idols, decorative swing',
        'Tulsi garlands, Pitambari cloth, Makhan-Mishri, Chhappan Bhog',
        'Dashansh Havan samagri, ghee, fruits, flower garlands, camphor',
      ],
      vidhiSteps: [
        'Day 1: Grand Kalash Yatra & Bhagwat Mahatmya',
        'Daily morning Mool Parayan & afternoon musical Katha',
        'Krishna Janmotsav, Govardhan & Rukmini Vivah celebrations',
        'Day 7: Sudama Charitra, Gita Saar & Vyas Pujan',
        'Purnahuti Havan & Maha Prasad',
      ],
    },
  },
  {
    id: 'ramcharitmanas-parayan',
    category: 'katha-yagna',
    image: '/images/katha-vivah.jpg',
    mantra: 'मंगल भवन अमंगल हारी । द्रवहु सुदसरथ अजर बिहारी ॥',
    hi: {
      title: 'श्री रामचरितमानस अखंड पारायण',
      subtitle: '24 घंटे का अविराम संगीतमय अखंड रामायण पाठ एवं हवन',
      duration: '24 घंटे (अविराम)',
      panditsCount: '4 – 6 रामायण पाठक',
      description:
        'गृह प्रवेश, विवाह वर्षगांठ, नवरात्रि या किसी भी मांगलिक कार्य में श्री रामचरितमानस के सातों कांडों का 24 घंटे का अखंड पाठ घर के वातावरण को राममय और मंगलकारी बना देता है।',
      benefits: [
        'परिवार में मर्यादा, एकता, संस्कार और आदर्श प्रेम की स्थापना',
        'सभी अमंगलों का नाश और घर में सकारात्मक राम-रक्षा कवच',
        'हनुमान जी एवं प्रभु श्रीराम की विशेष कृपा व अभय वरदान',
        'मानसिक शांति, संकट मुक्ति और शुभ कार्यों की सिद्धि',
      ],
      samagri: [
        'श्री रामचरितमानस ग्रंथ (मोटे अक्षर), राम दरबार प्रतिमा',
        'रामायण चौकी, लाल/पीला आसन, माइक/साउंड व्यवस्था',
        'अखंड घी का दीपक (24 घंटे हेतु पर्याप्त शुद्ध घी)',
        'तुलसी दल, चने-गुड़ का प्रसाद, बूंदी लड्डू, फल-फूल',
        'हवन कुंड, आम की लकड़ी, हवन सामग्री, पान-सुपारी',
      ],
      vidhiSteps: [
        'गणेश, गौरी, वरुण कलश, राम दरबार व हनुमान जी पूजन',
        'बालकांड से प्रारंभ कर अविराम 24 घंटे सस्वर चौपाई पाठ',
        'सुंदरकांड एवं लंकाकांड पर विशेष पुष्प वर्षा व आरती',
        'उत्तरकांड समापन एवं श्रीराम राज्याभिषेक पूजन',
        'रामायण हवन, पूर्णाहुति व महाप्रसाद वितरण',
      ],
    },
    mr: {
      title: 'श्री रामचरितमानस अखंड पारायण',
      subtitle: '24 तासांचे अखंड संगीतमय रामायण पठण व हवन',
      duration: '24 तास (अखंड)',
      panditsCount: '4 – 6 रामायण पाठक',
      description:
        'गृहप्रवेश, लग्नाचा वाढदिवस, नवरात्र किंवा कोणत्याही मंगल कार्यात श्री रामचरितमानसच्या सातही कांडांचे 24 तासांचे अखंड पठण घरातील वातावरण राममय व मंगलमय बनवते.',
      benefits: [
        'कुटुंबात मर्यादा, एकता, सुसंस्कार व आदर्श प्रेमाची स्थापना',
        'सर्व अमंगलांचा नाश व घरात सकारात्मक राम-रक्षा कवच',
        'हनुमानजी व प्रभू श्रीरामांची विशेष कृपा आणि अभय वरदान',
        'मानसिक शांती, संकट मुक्ती व शुभ कार्यांची सिद्धी',
      ],
      samagri: [
        'श्री रामचरितमानस ग्रंथ, राम दरबार प्रतिमा/फोटो',
        'रामायण चौरंग, लाल/पिवळे आसन, माईक व्यवस्था',
        'अखंड तुपाचा दिवा (24 तासांसाठी पुरेसे शुद्ध तूप)',
        'तुळशीची पाने, हरभरा-गूळ प्रसाद, बुंदी लाडू, फळे-फुले',
        'हवन कुंड, आंब्याची लाकडे, हवन साहित्य, विड्याची पाने-सुपारी',
      ],
      vidhiSteps: [
        'गणेश, गौरी, वरुण कलश, राम दरबार व हनुमानजी पूजन',
        'बालकांडापासून प्रारंभ करून अखंड 24 तास सस्वर चौपाई पठण',
        'सुंदरकांड व लंकाकांडावर विशेष पुष्पवृष्टी व आरती',
        'उत्तरकांड समापन व श्रीराम राज्याभिषेक पूजन',
        'रामायण हवन, पूर्णाहुती व महाप्रसाद वाटप',
      ],
    },
    en: {
      title: 'Shri Ramcharitmanas Akhand Parayan',
      subtitle: '24-hour continuous musical Akhand Ramayan chanting with Rajyabhishek',
      duration: '24 Hours (Continuous)',
      panditsCount: '4 – 6 Ramayan Pathaks',
      description:
        'A continuous 24-hour melodious recitation of all seven Kandas of Shri Ramcharitmanas—ideal for Griha Pravesh, anniversaries, or festive family gatherings to fill the home with divine grace.',
      benefits: [
        'Instills unity, values, and harmony within the family',
        'Creates a protective shield of positivity around the home',
        'Invokes blessings of Lord Shri Ram and Hanuman Ji',
        'Brings mental peace and fulfillment of auspicious endeavors',
      ],
      samagri: [
        'Shri Ramcharitmanas scripture & Ram Darbar idol/photo',
        'Ramayan chowki, red/yellow asan, sound/mic setup',
        'Akhand ghee diya with sufficient pure ghee for 24 hours',
        'Tulsi leaves, chana-jaggery prasad, boondi laddoo, fruits & flowers',
        'Havan kund, mango wood, havan samagri, betel leaves & supari',
      ],
      vidhiSteps: [
        'Ganesh, Gauri, Varun Kalash, Ram Darbar & Hanuman Puja',
        'Continuous 24-hour Chaupai chanting from Balkand onward',
        'Special Pushpa Varsha & Aarti during Sundarkand & Lankakand',
        'Uttarkand completion & Shri Ram Rajyabhishek Puja',
        'Ramayan Havan, Purnahuti & Maha Prasad',
      ],
    },
  },
  {
    id: 'vivah-sanskar',
    category: 'sanskar',
    image: '/images/katha-vivah.jpg',
    mantra: 'समञ्जन्तु विश्वेदेवाः समापो हृदयानि नौ । सप्तपदी सप्त वचनानि च ॥',
    hi: {
      title: 'शुभ विवाह संस्कार',
      subtitle: 'सप्तपदी, कन्यादान, पाणिग्रहण, लाजाहोम व संपूर्ण वैदिक विवाह विधि',
      duration: '3 – 5 घंटे',
      panditsCount: '2 वैदिक आचार्य',
      description:
        'हिंदू सनातन धर्म के सोलह संस्कारों में विवाह एक अत्यंत पवित्र बंधन है। हम वर-वधु और दोनों परिवारों को प्रत्येक वैदिक मंत्र का सरल अर्थ समझाते हुए हल्दी, मंडप, द्वारचार, कन्यादान, पाणिग्रहण, अग्नि परिक्रमा और सप्तपदी संस्कार पूर्ण कराते हैं।',
      benefits: [
        'अग्नि और देवताओं की साक्षी में पवित्र एवं अटूट दांपत्य बंधन',
        'वर-वधु को सप्तपदी के सातों वचनों का स्पष्ट अर्थ व संकल्प',
        'दोनों कुलों में सुख, सौभाग्य और वंश वृद्धि का आशीर्वाद',
        'शास्त्रीय एवं समयबद्ध वैदिक विवाह संपन्नता',
      ],
      samagri: [
        'विवाह कलश, मौर/मुकुट, वरमालाएं, हल्दी-मेहंदी सामग्री',
        'गठबंधन हेतु पीला वस्त्र, हल्दी की गांठ, सिक्का, दूर्वा',
        'लाजाहोम हेतु खील (धान की लावा), शुद्ध घी, समिधा',
        'कन्यादान हेतु तांबे की थाली, कुश, जल, वस्त्र व आभूषण',
        'सिंदूरदानी, मंगलसूत्र, पंचामृत, मधुपर्क (दही-शहद-घी)',
      ],
      vidhiSteps: [
        'गणेश पूजन, मातृका व मंडपाच्छादन',
        'वर स्वागत (मधुपर्क) एवं जयमाला',
        'कन्यादान, पाणिग्रहण और ग्रंथिबंधन',
        'लाजाहोम, अग्नि की चार/सात परिक्रमा एवं सप्तपदी',
        'सिंदूरदान, ध्रुव-अरुंधती दर्शन व आशीर्वाद',
      ],
    },
    mr: {
      title: 'शुभ विवाह संस्कार',
      subtitle: 'सप्तपदी, कन्यादान, पाणिग्रहण, लाजाहोम व संपूर्ण वैदिक विवाह विधी',
      duration: '3 – 5 तास',
      panditsCount: '2 वैदिक गुरुजी',
      description:
        'हिंदू सनातन धर्मातील सोळा संस्कारांपैकी विवाह हा अत्यंत पवित्र संस्कार आहे. वधू-वर व दोन्ही कुटुंबीयांना प्रत्येक वैदिक मंत्राचा सोपा अर्थ समजावून सांगत हळद, मंडप, कन्यादान, पाणिग्रहण, सप्तपदी आणि मंगल फेरे पूर्ण केले जातात.',
      benefits: [
        'अग्नी व देवांच्या साक्षीने पवित्र आणि अखंड वैवाहिक बंधन',
        'वधू-वरांना सप्तपदीच्या सातही वचनांचा स्पष्ट अर्थ व संकल्प',
        'दोन्ही कुळांमध्ये सुख, सौभाग्य व वंशवृद्धीचा आशीर्वाद',
        'शास्त्रोक्त व वेळेवर संपन्न होणारा वैदिक विवाह सोहळा',
      ],
      samagri: [
        'विवाह कलश, मुंडावळ्या/बाशिंग, वरमाला, हळद-मेहंदी साहित्य',
        'गाठ बांधण्यासाठी पिवळे वस्त्र, हळकुंड, नाणे, दुर्वा',
        'लाजाहोमासाठी साळीच्या लाह्या, शुद्ध तूप, समिधा',
        'कन्यादानासाठी तांब्याचे ताट, दर्भ, जल, वस्त्र व अलंकार',
        'कुंकू/सिंदूर करंडा, मंगळसूत्र, पंचामृत, मधुपर्क (दही-मध-तूप)',
      ],
      vidhiSteps: [
        'गणेश पूजन, मातृका व मंडप प्रतिष्ठा',
        'वर स्वागत (मधुपर्क) व वरमाला',
        'कन्यादान, पाणिग्रहण व गाठ बंधन',
        'लाजाहोम, अग्नी प्रदक्षिणा व सप्तपदी',
        'सिंदूरदान, ध्रुव-अरुंधती दर्शन व आशीर्वाद',
      ],
    },
    en: {
      title: 'Vedic Vivah Sanskar',
      subtitle: 'Complete Hindu wedding with Saptapadi, Kanyadaan & mantra meanings explained',
      duration: '3 – 5 Hours',
      panditsCount: '2 Vedic Acharyas',
      description:
        'Marriage is among the most sacred of the sixteen Vedic Sanskars. We conduct every ceremony—from Ganesh Puja and Madhuparka to Kanyadaan, Panigrahan, Lajahom, Mangal Pheras, and Saptapadi—clearly explaining every Sanskrit vow.',
      benefits: [
        'Sacred lifelong bond sanctified before Agni and Vedic deities',
        'Clear understanding of all seven Saptapadi wedding vows',
        'Blessings of harmony and prosperity for both families',
        'Authentic, well-paced, joyful Vedic wedding ceremony',
      ],
      samagri: [
        'Vivah Kalash, wedding garlands (Varmala), Haldi-Mehendi items',
        'Yellow Gathbandhan cloth, turmeric root, coin, Durva',
        'Puffed paddy (Laja) for Lajahom, pure cow ghee, samidha',
        'Copper Kanyadaan thali, Kusha grass, water vessel, garments',
        'Sindoor box, Mangalsutra, Panchamrit, Madhuparka (curd-honey-ghee)',
      ],
      vidhiSteps: [
        'Ganesh Puja, Matrika & Mandap consecration',
        'Groom welcome (Madhuparka) & Varmala',
        'Kanyadaan, Panigrahan & Gathbandhan',
        'Lajahom, sacred Agni Pheras & Saptapadi',
        'Sindoor Daan, Dhruv-Arundhati Darshan & blessings',
      ],
    },
  },
  {
    id: 'janeu-sanskar',
    category: 'sanskar',
    image: '/images/navchandi-havan.jpg',
    mantra: 'ॐ भूर्भुवः स्वः तत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि धियो यो नः प्रचोदयात् ॥',
    hi: {
      title: 'जनेऊ संस्कार (यज्ञोपवीत)',
      subtitle: 'ब्रह्मचर्य व शिक्षा का प्रारंभिक वैदिक उपनयन एवं गायत्री दीक्षा',
      duration: '3 – 4 घंटे',
      panditsCount: '2 वैदिक आचार्य',
      description:
        'जनेऊ (उपनयन) संस्कार सनातन धर्म के प्रमुख संस्कारों में से एक है, जिसके द्वारा बटुक को वेदाध्ययन, सद्गुण, संयम और गायत्री मंत्र की दीक्षा दी जाती है। इसे विधिपूर्वक मुंडन, यज्ञोपवीत धारण, भिक्षाटन व काशी यात्रा के साथ संपन्न कराया जाता है।',
      benefits: [
        'बटुक में विद्या, बुद्धि, तेज और संस्कारों का विकास',
        'गायत्री महामंत्र के जाप का शास्त्रीय अधिकार प्राप्त होना',
        'त्रिवृत सूत (ब्रह्मा, विष्णु, महेश व पितृ-ऋषि-देव ऋण) का बोध',
        'दीर्घायु, उत्तम स्वास्थ्य और जीवन में अनुशासन की प्राप्ति',
      ],
      samagri: [
        'पलाश का दंड, मेखला (मूंज की डोरी), मृगचर्म प्रतीकात्मक',
        'नवीन यज्ञोपवीत (जनेऊ) जोड़े, पीली धोती-गमछा, खडाऊं',
        'मातृ-भोजन (माता के हाथ से भिक्षा थाली व मिष्ठान्न)',
        'भिक्षा झोली, छाता व छड़ी (काशी गमन रस्म हेतु)',
        'हवन कुंड, समिधा, घी, हल्दी, कुमकुम, कलश व नारियल',
      ],
      vidhiSteps: [
        'गणेश, पुण्याहवाचन एवं नांदीश्राद्ध (पितृ स्मरण)',
        'बटुक मुंडन (केश वपन) एवं मंगल स्नान',
        'यज्ञोपवीत धारण, मेखला बंधन एवं दंड ग्रहण',
        'आचार्य द्वारा गुरु-मंत्र (गायत्री मंत्र) उपदेश',
        'भिक्षाटन, काशी यात्रा मनावन, हवन व आशीर्वाद',
      ],
    },
    mr: {
      title: 'मुंज / जनेऊ संस्कार (उपनयन)',
      subtitle: 'ब्रह्मचर्य व विद्याध्ययनाचा प्रारंभिक वैदिक उपनयन आणि गायत्री दीक्षा',
      duration: '3 – 4 तास',
      panditsCount: '2 वैदिक गुरुजी',
      description:
        'मुंज (उपनयन/जनेऊ) संस्कार हा सनातन धर्मातील प्रमुख संस्कारांपैकी एक आहे. या संस्काराद्वारे बटुला वेदाध्ययन, सद्गुण, संयम आणि गायत्री मंत्राची दीक्षा दिली जाते. मुंडन, यज्ञोपवीत धारण, भिक्षावळ व काशी यात्रेसह हा विधी संपन्न केला जातो.',
      benefits: [
        'बटूमध्ये विद्या, बुद्धी, तेज व सुसंस्कारांचा विकास होतो',
        'गायत्री महामंत्राच्या जपाचा शास्त्रीय अधिकार प्राप्त होतो',
        'त्रिसूत्र (ब्रह्मा, विष्णू, महेश व देव-ऋषी-पितृ ऋण) चे भान होते',
        'दीर्घायुष्य, उत्तम आरोग्य व जीवनात शिस्तीची प्राप्ती होते',
      ],
      samagri: [
        'पळसाचा दंड, मेखला (मुंजाची दोरी), मृगचर्म प्रतीकात्मक',
        'नवीन यज्ञोपवीत (जानवे) जोड, पिवळे धोतर-उपरणे, लाकडी खडावा',
        'मातृभोजन (मातेच्या हातून भिक्षा थाळी व मिठाई)',
        'भिक्षा झोळी, छत्री व काठी (काशी यात्रेच्या विधीसाठी)',
        'हवन कुंड, समिधा, तूप, हळद, कुंकू, कलश व नारळ',
      ],
      vidhiSteps: [
        'गणेश, पुण्याहवाचन व नांदीश्राद्ध (पितृ स्मरण)',
        'बटू मुंडन (केशवपन) व मंगल स्नान',
        'यज्ञोपवीत धारण, मेखला बंधन व दंड ग्रहण',
        'आचार्यांकडून गुरुमंत्र (गायत्री मंत्र) उपदेश',
        'भिक्षावळ, काशी यात्रा, हवन व आशीर्वाद',
      ],
    },
    en: {
      title: 'Janeu / Upanayan Sanskar (Munj)',
      subtitle: 'Sacred thread ceremony introducing Gayatri Mantra Updesh & Vedic blessings',
      duration: '3 – 4 Hours',
      panditsCount: '2 Vedic Acharyas',
      description:
        'The Upanayan (Janeu / Munj) ceremony initiates the young student into disciplined Vedic learning, values, and Gayatri Mantra Sadhana—complete with Mundan, sacred thread investiture, Bhikshatan, and Kashi Yatra.',
      benefits: [
        'Cultivates intellect, discipline, and noble values in the child',
        'Grants sacred initiation into the Gayatri Mahamantra',
        'Teaches gratitude toward Devas, Rishis, and ancestors',
        'Blesses the initiate with longevity, clarity, and good health',
      ],
      samagri: [
        'Palash wooden staff (Dand), Mekhala waist cord',
        'New sacred thread (Janeu) pairs, yellow dhoti-angavastram, wooden paduka',
        'Matri-bhojan sweets & offerings from the mother',
        'Bhiksha pouch, umbrella & walking stick for Kashi Yatra ritual',
        'Havan kund, samidha, ghee, turmeric, kumkum, Kalash & coconut',
      ],
      vidhiSteps: [
        'Ganesh, Punyahavachan & Nandishraddh (ancestral remembrance)',
        'Batuk Mundan & auspicious bath',
        'Sacred Janeu wearing, Mekhala & Dand acceptance',
        'Gayatri Mantra initiation (Guru Updesh) by Acharya',
        'Bhikshatan, Kashi Yatra, Havan & elders’ blessings',
      ],
    },
  },
];

const PAGE_TITLES = {
  hi: 'मुंबई पूजा | पं. बृजेन्द्र चतुर्वेदी - संपूर्ण वैदिक पूजा एवं अनुष्ठान',
  mr: 'मुंबई पूजा | पं. बृजेन्द्र चतुर्वेदी - संपूर्ण वैदिक पूजा व अनुष्ठान',
  en: 'Mumbai Pooja | Pt. Brijendra Chaturvedi - Authentic Vedic Rituals',
};

const VALID_PAGES = new Set(['home', 'poojas', 'samagri', 'about', 'reviews', 'guides', 'contact']);

function getPageFromHash() {
  const raw = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();
  return VALID_PAGES.has(raw) ? raw : 'home';
}

export default function App() {
  const { lang } = useLanguage();
  const [showSplash, setShowSplash] = useState(true);
  const [currentPage, setCurrentPage] = useState(getPageFromHash);
  const [selectedPooja, setSelectedPooja] = useState(null);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    document.title = PAGE_TITLES[lang];
  }, [lang]);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(getPageFromHash());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = useCallback((pageId) => {
    const next = VALID_PAGES.has(pageId) ? pageId : 'home';
    setCurrentPage(next);
    const targetHash = next === 'home' ? '#/' : `#/${next}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    let active = true;

    fluteEngine.onTrackChange = (idx) => {
      if (active) setTrackIndex(idx);
    };
    fluteEngine.onPlayStateChange = (playing) => {
      if (active) setIsMusicPlaying(playing);
    };

    // Mount official YouTube IFrame player for "Om Gan Ganpataye Mantra (Meditative India, Parul Mishra)"
    fluteEngine.initYouTubePlayer('yt-om-ganpati-player');

    const tryAutoStart = async () => {
      const running = await fluteEngine.start(0);
      if (active && running) {
        setIsMusicPlaying(true);
      }
    };

    // Start immediately on website open (< 1s)
    tryAutoStart();

    const unlockOnGesture = async () => {
      const running = await fluteEngine.resumeIfPaused();
      if (active && running && fluteEngine.isPlaying) {
        setIsMusicPlaying(true);
        window.removeEventListener('pointerdown', unlockOnGesture);
        window.removeEventListener('mousedown', unlockOnGesture);
        window.removeEventListener('keydown', unlockOnGesture);
        window.removeEventListener('touchstart', unlockOnGesture);
        window.removeEventListener('click', unlockOnGesture);
      }
    };

    window.addEventListener('pointerdown', unlockOnGesture, { passive: true });
    window.addEventListener('mousedown', unlockOnGesture, { passive: true });
    window.addEventListener('keydown', unlockOnGesture, { passive: true });
    window.addEventListener('touchstart', unlockOnGesture, { passive: true });
    window.addEventListener('click', unlockOnGesture, { passive: true });

    return () => {
      active = false;
      fluteEngine.onTrackChange = null;
      fluteEngine.onPlayStateChange = null;
      window.removeEventListener('pointerdown', unlockOnGesture);
      window.removeEventListener('mousedown', unlockOnGesture);
      window.removeEventListener('keydown', unlockOnGesture);
      window.removeEventListener('touchstart', unlockOnGesture);
      window.removeEventListener('click', unlockOnGesture);
      fluteEngine.pause();
    };
  }, []);

  const handleEnterFromSplash = useCallback(async () => {
    setShowSplash(false);
    const running = await fluteEngine.resumeIfPaused();
    if (running) setIsMusicPlaying(true);
  }, []);

  const handleSelectTrack = useCallback(async (nextIndex) => {
    setTrackIndex(nextIndex);
    const running = await fluteEngine.start(nextIndex);
    if (running) setIsMusicPlaying(true);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF9F2] text-[#2A1810] overflow-x-clip">
      <AnimatePresence>
        {showSplash && <SplashScreen onEnter={handleEnterFromSplash} />}
      </AnimatePresence>

      {/* Scroll Reading Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-400 via-orange-500 to-red-600 origin-left z-50"
      />

      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            {currentPage === 'home' && (
              <>
                <HeroSection poojas={POOJA_LIST} onSelectPooja={setSelectedPooja} />
                <HomeHighlights
                  poojas={POOJA_LIST}
                  onSelectPooja={setSelectedPooja}
                  onNavigate={handleNavigate}
                />
              </>
            )}
            {currentPage === 'poojas' && (
              <PoojaCatalog poojas={POOJA_LIST} onSelectPooja={setSelectedPooja} />
            )}
            {currentPage === 'samagri' && (
              <SamagriOverview poojas={POOJA_LIST} onSelectPooja={setSelectedPooja} />
            )}
            {currentPage === 'about' && <AboutPandit />}
            {currentPage === 'reviews' && (
              <ReviewsPage poojas={POOJA_LIST} onNavigate={handleNavigate} />
            )}
            {currentPage === 'guides' && <BlogsAndFaq onNavigate={handleNavigate} />}
            {currentPage === 'contact' && <ContactPage poojas={POOJA_LIST} />}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onNavigate={handleNavigate} />

      <FluteMusicPlayer
        isPlaying={isMusicPlaying}
        trackIndex={trackIndex}
        onSelectTrack={handleSelectTrack}
      />

      {/* Hidden 1x1 YouTube Player Container for Official "Om Gan Ganpataye Mantra" */}
      <div
        aria-hidden="true"
        className="fixed bottom-0 left-0 w-px h-px opacity-0 pointer-events-none overflow-hidden"
      >
        <div id="yt-om-ganpati-player" />
      </div>

      <PoojaDetailModal
        key={selectedPooja?.id || 'closed'}
        pooja={selectedPooja}
        onClose={() => setSelectedPooja(null)}
      />
    </div>
  );
}
