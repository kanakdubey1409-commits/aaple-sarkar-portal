import { useEffect, useMemo, useRef, useState } from "react";

// ─────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────
type Lang = "en" | "hi";

interface Service {
  id: string;
  icon: string;
  nameEn: string;
  nameHi: string;
  descEn: string;
  descHi: string;
  video: string;
  stepsEn: string[];
  documentsEn: string[];
  documentsHi: string[];
  processingTimeEn: string;
  processingTimeHi: string;
}

interface ChatMessage {
  id: number;
  from: "bot" | "user";
  text: string;
}

// ─────────────────────────────────────────────
// i18n strings
// ─────────────────────────────────────────────
const t = {
  en: {
    portalName: "GovGuide Portal",
    navHome: "Home",
    navServices: "Services",
    navHelp: "Help",
    navAbout: "About",
    langToggle: "EN | हि",
    heroTitle: "GovGuide Portal",
    heroSubtitle:
      "Your guide to applying for government services — step by step, no agent needed.",
    benefit1Title: "Easy",
    benefit1Desc: "Simple guided steps anyone can follow",
    benefit2Title: "Transparent",
    benefit2Desc: "Know exactly what documents you need",
    benefit3Title: "No Agent Required",
    benefit3Desc: "Apply directly, save money and time",
    servicesTitle: "Government Services",
    searchPlaceholder: "Search services...",
    learnMore: "Learn More →",
    close: "✕ Close",
    stepByStep: "Step-by-Step Guide",
    requiredDocs: "Required Documents",
    processingTime: "Estimated Processing Time",
    watchVideo: "Watch Tutorial Video",
    helpTitle: "Common Problems & Solutions",
    help1Title: "Application Rejected",
    help1Desc:
      "Your application may be rejected due to mismatched documents, incomplete information, or incorrect service selection. Re-check all details, ensure Aadhaar matches your name, and re-apply with correct documents.",
    help2Title: "Documents Upload Issue",
    help2Desc:
      "Ensure files are in PDF, JPG, or PNG format and under 2MB. Use a scanner app on your phone. Avoid uploading blurry or incomplete documents. Clear cache and try a different browser if the upload still fails.",
    help3Title: "Status Pending",
    help3Desc:
      "Processing times vary. If your application has been pending beyond the estimated time, visit the helpdesk at your nearest Seva Kendra or call 1800-120-8040 (toll-free). Carry your application reference number.",
    aboutTitle: "About GovGuide Portal",
    aboutP1:
      "GovGuide Portal is a citizen-centric platform designed to make government services accessible to every Indian citizen — regardless of education level, location, or technical literacy. Our mission is to eliminate the need for paid agents or middlemen.",
    aboutP2:
      "We provide step-by-step guidance with video tutorials for common services like Income Certificate, Caste Certificate, Domicile Certificate, and Ration Card. Each guide walks you through required documents, the application process, fees, and expected timelines — in plain language.",
    aboutP3:
      "Whether you are in a village or a city, GovGuide empowers you to apply for government services directly, transparently, and confidently. Digital India, powered by informed citizens.",
    helplineBtn: "📞 Contact Helpline",
    helplineAlert:
      "Helpline Number: 1800-120-8040 (Toll-free, Mon–Sat 9AM–6PM)",
    footerCopyright: "© 2025 GovGuide Portal",
    footerDisclaimer:
      "This is an educational prototype. Not affiliated with any government body.",
    backToTop: "↑ Back to Top",
    noResults: "No services found matching your search.",
    statLabel1: "Services Covered",
    statLabel2: "Free to Use",
    statLabel3: "Agents Needed",
    needMoreHelp: "Need more help? Our support team is ready to assist.",
    tollfree: "Toll-free · Mon–Sat · 9AM–6PM",
    proTip: "Pro Tip",
    proTipText:
      "Keep digital copies of all documents on your phone or DigiLocker before visiting the office.",
    timeNote: "Times are approximate and may vary by district.",
  },
  hi: {
    portalName: "गवगाइड पोर्टल",
    navHome: "होम",
    navServices: "सेवाएँ",
    navHelp: "सहायता",
    navAbout: "हमारे बारे में",
    langToggle: "हि | EN",
    heroTitle: "गवगाइड पोर्टल",
    heroSubtitle:
      "सरकारी सेवाओं के लिए आवेदन की मार्गदर्शिका — चरण दर चरण, बिना एजेंट के।",
    benefit1Title: "आसान",
    benefit1Desc: "सरल मार्गदर्शित चरण जो कोई भी अनुसरण कर सकता है",
    benefit2Title: "पारदर्शी",
    benefit2Desc: "जानें कि आपको कौन से दस्तावेज़ चाहिए",
    benefit3Title: "एजेंट की ज़रूरत नहीं",
    benefit3Desc: "सीधे आवेदन करें, पैसे और समय बचाएं",
    servicesTitle: "सरकारी सेवाएँ",
    searchPlaceholder: "सेवाएँ खोजें...",
    learnMore: "अधिक जानें →",
    close: "✕ बंद करें",
    stepByStep: "चरण-दर-चरण गाइड",
    requiredDocs: "आवश्यक दस्तावेज़",
    processingTime: "प्रसंस्करण समय",
    watchVideo: "ट्यूटोरियल वीडियो देखें",
    helpTitle: "सामान्य समस्याएं और समाधान",
    help1Title: "आवेदन अस्वीकृत",
    help1Desc:
      "आपका आवेदन दस्तावेज़ों में गड़बड़ी, अधूरी जानकारी, या गलत सेवा चुनने के कारण अस्वीकृत हो सकता है। सभी विवरण फिर से जांचें, सुनिश्चित करें कि आधार में नाम सही हो, और सही दस्तावेज़ों के साथ दोबारा आवेदन करें।",
    help2Title: "दस्तावेज़ अपलोड समस्या",
    help2Desc:
      "सुनिश्चित करें कि फ़ाइलें PDF, JPG, या PNG में हों और 2MB से कम हों। अपने फ़ोन पर स्कैनर ऐप का उपयोग करें। धुंधले या अधूरे दस्तावेज़ अपलोड न करें। यदि समस्या जारी रहे तो कैशे साफ़ करें और दूसरे ब्राउज़र का उपयोग करें।",
    help3Title: "स्थिति लंबित",
    help3Desc:
      "प्रसंस्करण समय भिन्न होता है। यदि आपका आवेदन अनुमानित समय से अधिक लंबित हो, तो निकटतम सेवा केन्द्र पर जाएं या 1800-120-8040 (टोल-फ्री) पर कॉल करें। अपना आवेदन संदर्भ नंबर साथ रखें।",
    aboutTitle: "गवगाइड पोर्टल के बारे में",
    aboutP1:
      "गवगाइड पोर्टल एक नागरिक-केन्द्रित प्लेटफ़ॉर्म है जो हर भारतीय नागरिक को सरकारी सेवाएं सुलभ बनाने के लिए बनाया गया है — शिक्षा स्तर, स्थान या तकनीकी ज्ञान की परवाह किए बिना।",
    aboutP2:
      "हम आय प्रमाण पत्र, जाति प्रमाण पत्र, निवास प्रमाण पत्र और राशन कार्ड जैसी सामान्य सेवाओं के लिए वीडियो ट्यूटोरियल के साथ चरण-दर-चरण मार्गदर्शन प्रदान करते हैं।",
    aboutP3:
      "चाहे आप गाँव में हों या शहर में, गवगाइड आपको सरकारी सेवाओं के लिए सीधे, पारदर्शी और आत्मविश्वास के साथ आवेदन करने में सक्षम बनाता है। डिजिटल इंडिया, सूचित नागरिकों द्वारा संचालित।",
    helplineBtn: "📞 हेल्पलाइन संपर्क करें",
    helplineAlert:
      "हेल्पलाइन नंबर: 1800-120-8040 (टोल-फ्री, सोम–शनि सुबह 9–शाम 6 बजे)",
    footerCopyright: "© 2025 गवगाइड पोर्टल",
    footerDisclaimer: "यह एक शैक्षिक प्रोटोटाइप है। किसी सरकारी निकाय से संबद्ध नहीं।",
    backToTop: "↑ ऊपर जाएं",
    noResults: "आपकी खोज से मेल खाने वाली कोई सेवा नहीं मिली।",
    statLabel1: "सेवाएँ कवर",
    statLabel2: "निःशुल्क",
    statLabel3: "एजेंट की ज़रूरत",
    needMoreHelp: "अधिक सहायता चाहिए? हमारी सहायता टीम तैयार है।",
    tollfree: "टोल-फ्री · सोम–शनि · सुबह 9–शाम 6 बजे",
    proTip: "उपयोगी सुझाव",
    proTipText:
      "कार्यालय जाने से पहले अपने फ़ोन या DigiLocker पर सभी दस्तावेज़ों की डिजिटल प्रतियां रखें।",
    timeNote: "समय अनुमानित है और जिले के अनुसार भिन्न हो सकता है।",
  },
};

// ─────────────────────────────────────────────
// Services data
// ─────────────────────────────────────────────
const services: Service[] = [
  {
    id: "income",
    icon: "📋",
    nameEn: "Income Certificate",
    nameHi: "आय प्रमाण पत्र",
    descEn:
      "Official proof of annual family income, required for scholarships and government schemes.",
    descHi:
      "वार्षिक पारिवारिक आय का आधिकारिक प्रमाण, छात्रवृत्ति और सरकारी योजनाओं के लिए आवश्यक।",
    video: "https://www.youtube.com/embed/sHVU8Z7ymvk",
    stepsEn: [
      "Visit your district tehsildar office or state e-portal",
      "Fill in the income certificate application form",
      "Attach supporting documents (Aadhaar, ration card, income proof)",
      "Pay the nominal fee (₹30–₹50)",
      "Track your application using the reference number",
      "Collect the certificate from the office or download online",
    ],
    documentsEn: [
      "Aadhaar Card",
      "Ration Card",
      "Self-declaration of income",
      "Passport-size photo",
      "Address proof",
    ],
    documentsHi: [
      "आधार कार्ड",
      "राशन कार्ड",
      "आय का स्व-घोषणा पत्र",
      "पासपोर्ट साइज़ फ़ोटो",
      "पते का प्रमाण",
    ],
    processingTimeEn: "7–15 working days",
    processingTimeHi: "7–15 कार्य दिवस",
  },
  {
    id: "caste",
    icon: "📜",
    nameEn: "Caste Certificate",
    nameHi: "जाति प्रमाण पत्र",
    descEn:
      "Official certificate of caste/tribe status required for reservations and welfare schemes.",
    descHi:
      "आरक्षण और कल्याण योजनाओं के लिए जाति/जनजाति स्थिति का आधिकारिक प्रमाण पत्र।",
    video: "https://www.youtube.com/embed/5fStjmq56HY",
    stepsEn: [
      "Visit the Tehsildar or SDM office, or the state's online portal",
      "Fill in the caste certificate application form",
      "Attach Aadhaar and an existing caste certificate from a parent/relative",
      "Submit the form and pay processing fee",
      "Get verification done by the revenue officer",
      "Collect or download the certificate after approval",
    ],
    documentsEn: [
      "Aadhaar Card",
      "Parent/sibling caste certificate",
      "Ration Card",
      "Address proof",
      "School leaving certificate (for age proof)",
    ],
    documentsHi: [
      "आधार कार्ड",
      "माता-पिता/भाई-बहन का जाति प्रमाण पत्र",
      "राशन कार्ड",
      "पते का प्रमाण",
      "स्कूल छोड़ने का प्रमाण पत्र (आयु प्रमाण के लिए)",
    ],
    processingTimeEn: "15–30 working days",
    processingTimeHi: "15–30 कार्य दिवस",
  },
  {
    id: "domicile",
    icon: "🏠",
    nameEn: "Domicile Certificate",
    nameHi: "निवास प्रमाण पत्र",
    descEn:
      "Proves residence in a particular state — required for jobs, education, and state welfare benefits.",
    descHi:
      "किसी राज्य में निवास साबित करता है — नौकरी, शिक्षा और राज्य कल्याण लाभ के लिए आवश्यक।",
    video: "https://www.youtube.com/embed/iRdPLvDnX3s",
    stepsEn: [
      "Go to the tehsildar office or state portal (e.g. e-District portal)",
      "Fill the domicile application mentioning years of residence",
      "Attach Aadhaar and address proof documents",
      "Pay the application fee",
      "A verification may be done at your address",
      "Certificate is issued and can be downloaded digitally",
    ],
    documentsEn: [
      "Aadhaar Card",
      "Rent agreement or electricity bill (address proof)",
      "Ration Card",
      "Passport-size photo",
      "School/college certificate (if applicable)",
    ],
    documentsHi: [
      "आधार कार्ड",
      "किराया समझौता या बिजली बिल (पते का प्रमाण)",
      "राशन कार्ड",
      "पासपोर्ट साइज़ फ़ोटो",
      "स्कूल/कॉलेज प्रमाण पत्र (यदि लागू हो)",
    ],
    processingTimeEn: "7–15 working days",
    processingTimeHi: "7–15 कार्य दिवस",
  },
  {
    id: "ration",
    icon: "🌾",
    nameEn: "Ration Card",
    nameHi: "राशन कार्ड",
    descEn:
      "Entitles families to subsidised food grains under the Public Distribution System (PDS).",
    descHi:
      "सार्वजनिक वितरण प्रणाली (PDS) के तहत परिवारों को सब्सिडी वाले खाद्यान्न का अधिकार देता है।",
    video: "https://www.youtube.com/embed/OrNfSSJjf1k",
    stepsEn: [
      "Visit the District Supply Office or the state food portal online",
      "Fill in the ration card application with family member details",
      "Attach Aadhaar for all members and address proof",
      "Submit and pay nominal fee if applicable",
      "A field verification may be conducted",
      "Ration card issued physically or via SMS/email",
    ],
    documentsEn: [
      "Aadhaar of all family members",
      "Address proof (utility bill / rent agreement)",
      "Passport-size photos",
      "Bank passbook (for BPL verification)",
      "Old ration card (if renewing)",
    ],
    documentsHi: [
      "सभी परिवार के सदस्यों का आधार",
      "पते का प्रमाण (बिजली बिल / किराया समझौता)",
      "पासपोर्ट साइज़ फ़ोटो",
      "बैंक पासबुक (BPL सत्यापन के लिए)",
      "पुराना राशन कार्ड (नवीनीकरण के मामले में)",
    ],
    processingTimeEn: "30–45 working days",
    processingTimeHi: "30–45 कार्य दिवस",
  },
];

// ─────────────────────────────────────────────
// Helper: smooth scroll to section
// ─────────────────────────────────────────────
function scrollTo(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

// ─────────────────────────────────────────────
// Chatbot: bot logic
// ─────────────────────────────────────────────
const chatTopics = {
  en: [
    "Income Certificate",
    "Caste Certificate",
    "Domicile Certificate",
    "Ration Card",
    "Application Rejected",
    "Upload Issue",
    "Status Check",
    "📞 Helpline",
  ],
  hi: [
    "आय प्रमाण पत्र",
    "जाति प्रमाण पत्र",
    "निवास प्रमाण पत्र",
    "राशन कार्ड",
    "आवेदन अस्वीकृत",
    "अपलोड समस्या",
    "स्थिति जाँच",
    "📞 हेल्पलाइन",
  ],
};

const botResponses: Record<string, { en: string; hi: string }> = {
  income: {
    en: "📋 Income Certificate requires: Aadhaar, Ration Card, self-declaration of income, passport photo, address proof. Processing: 7–15 working days. Fee: ₹30–₹50. Apply at your tehsildar office or state e-portal.",
    hi: "📋 आय प्रमाण पत्र के लिए आवश्यक: आधार, राशन कार्ड, आय का स्व-घोषणा पत्र, पासपोर्ट फ़ोटो, पते का प्रमाण। प्रसंस्करण समय: 7–15 कार्य दिवस। शुल्क: ₹30–₹50। अपने तहसीलदार कार्यालय या राज्य ई-पोर्टल पर आवेदन करें।",
  },
  caste: {
    en: "📜 Caste Certificate requires: Aadhaar, parent's caste certificate, Ration Card, address proof, school leaving certificate. Processing: 15–30 working days. Apply at Tehsildar/SDM office.",
    hi: "📜 जाति प्रमाण पत्र के लिए आवश्यक: आधार, माता-पिता का जाति प्रमाण पत्र, राशन कार्ड, पते का प्रमाण, स्कूल छोड़ने का प्रमाण पत्र। प्रसंस्करण: 15–30 कार्य दिवस। तहसीलदार/SDM कार्यालय में आवेदन करें।",
  },
  domicile: {
    en: "🏠 Domicile Certificate requires: Aadhaar, rent/electricity bill, Ration Card, passport photo. Processing: 7–15 working days. Apply at tehsildar office or e-District portal.",
    hi: "🏠 निवास प्रमाण पत्र के लिए आवश्यक: आधार, किराया/बिजली बिल, राशन कार्ड, पासपोर्ट फ़ोटो। प्रसंस्करण: 7–15 कार्य दिवस। तहसीलदार कार्यालय या e-District पोर्टल पर आवेदन करें।",
  },
  ration: {
    en: "🌾 Ration Card requires: Aadhaar of all family members, address proof, passport photos, bank passbook. Processing: 30–45 working days. Apply at District Supply Office.",
    hi: "🌾 राशन कार्ड के लिए आवश्यक: सभी परिवार सदस्यों का आधार, पते का प्रमाण, पासपोर्ट फ़ोटो, बैंक पासबुक। प्रसंस्करण: 30–45 कार्य दिवस। जिला आपूर्ति कार्यालय में आवेदन करें।",
  },
  rejected: {
    en: "❌ Application rejected? Re-check: (1) Documents match Aadhaar name, (2) All fields filled correctly, (3) Files are clear (PDF/JPG under 2MB). Re-apply with corrected documents.",
    hi: "❌ आवेदन अस्वीकृत? जाँच करें: (1) दस्तावेज़ आधार नाम से मेल खाते हों, (2) सभी फ़ील्ड सही भरे हों, (3) फ़ाइलें स्पष्ट हों (PDF/JPG, 2MB से कम)। सही दस्तावेज़ों के साथ पुनः आवेदन करें।",
  },
  upload: {
    en: "📁 Upload tips: Use PDF, JPG or PNG. File must be under 2MB. Use a scanner app on your phone. Clear browser cache if issue persists.",
    hi: "📁 अपलोड सुझाव: PDF, JPG या PNG का उपयोग करें। फ़ाइल 2MB से कम होनी चाहिए। अपने फ़ोन पर स्कैनर ऐप का उपयोग करें। समस्या बनी रहे तो ब्राउज़र कैशे साफ़ करें।",
  },
  status: {
    en: "⏳ Check status at your state's e-District portal using your application reference number. If pending beyond estimated time, call 1800-120-8040.",
    hi: "⏳ अपने आवेदन संदर्भ नंबर का उपयोग करके अपने राज्य के e-District पोर्टल पर स्थिति जाँचें। अनुमानित समय से अधिक लंबित होने पर 1800-120-8040 पर कॉल करें।",
  },
  helpline: {
    en: "📞 Helpline: 1800-120-8040 (Toll-free, Mon–Sat, 9AM–6PM). You can also visit your nearest Seva Kendra.",
    hi: "📞 हेल्पलाइन: 1800-120-8040 (टोल-फ्री, सोम–शनि, सुबह 9–शाम 6 बजे)। आप अपने निकटतम सेवा केंद्र पर भी जा सकते हैं।",
  },
  fallback: {
    en: "I'm not sure about that. Please choose one of the options below or call 1800-120-8040.",
    hi: "मुझे इसके बारे में जानकारी नहीं है। कृपया नीचे दिए गए विकल्पों में से चुनें या 1800-120-8040 पर कॉल करें।",
  },
};

function getBotResponse(
  input: string,
  lang: Lang,
): { key: string; text: string } {
  const q = input.toLowerCase();

  // Topic button clicks — match by display label
  if (q.includes("income certificate") || q.includes("आय प्रमाण पत्र"))
    return { key: "income", text: botResponses.income[lang] };
  if (q.includes("caste certificate") || q.includes("जाति प्रमाण पत्र"))
    return { key: "caste", text: botResponses.caste[lang] };
  if (
    q.includes("domicile") ||
    q.includes("निवास") ||
    q.includes("residence") ||
    q.includes("nivas")
  )
    return { key: "domicile", text: botResponses.domicile[lang] };
  if (q.includes("ration") || q.includes("राशन"))
    return { key: "ration", text: botResponses.ration[lang] };
  if (
    q.includes("reject") ||
    q.includes("अस्वीकृत") ||
    q.includes("application rejected")
  )
    return { key: "rejected", text: botResponses.rejected[lang] };
  if (q.includes("upload") || q.includes("file") || q.includes("अपलोड"))
    return { key: "upload", text: botResponses.upload[lang] };
  if (
    q.includes("status") ||
    q.includes("pending") ||
    q.includes("track") ||
    q.includes("स्थिति") ||
    q.includes("status check")
  )
    return { key: "status", text: botResponses.status[lang] };
  if (
    q.includes("help") ||
    q.includes("phone") ||
    q.includes("call") ||
    q.includes("helpline") ||
    q.includes("हेल्पलाइन") ||
    q.includes("📞")
  )
    return { key: "helpline", text: botResponses.helpline[lang] };

  return { key: "fallback", text: botResponses.fallback[lang] };
}

// ─────────────────────────────────────────────
// Component: Chatbot
// ─────────────────────────────────────────────
function Chatbot({ lang }: { lang: Lang }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [showBackToMenu, setShowBackToMenu] = useState(false);
  const [_msgIdCounter, setMsgIdCounter] = useState(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const hasOpenedRef = useRef(false);

  const welcomeMsg = {
    en: "Hi! I'm Sarkar Mitra 🙏 How can I help you today?",
    hi: "नमस्ते! मैं सरकार मित्र हूँ 🙏 आज मैं आपकी कैसे मदद कर सकता हूँ?",
  };

  const backLabel = { en: "🔙 Back to Menu", hi: "🔙 मुख्य मेनू पर वापस" };

  function nextId(current: number) {
    return current + 1;
  }

  // Open chat: send welcome message once
  function handleOpen() {
    setIsOpen(true);
    if (!hasOpenedRef.current) {
      hasOpenedRef.current = true;
      setMsgIdCounter((prev) => {
        const id = nextId(prev);
        setMessages([{ id, from: "bot", text: welcomeMsg[lang] }]);
        return id;
      });
      setShowBackToMenu(false);
    }
  }

  // Focus input when panel opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  function addMessages(userText: string, botText: string) {
    setMsgIdCounter((prev) => {
      const userId = nextId(prev);
      const botId = nextId(userId);
      setMessages((msgs) => [
        ...msgs,
        { id: userId, from: "user", text: userText },
        { id: botId, from: "bot", text: botText },
      ]);
      return botId;
    });
    // Scroll to bottom after React re-render
    requestAnimationFrame(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    });
  }

  function handleTopicClick(topic: string) {
    const { text } = getBotResponse(topic, lang);
    addMessages(topic, text);
    setShowBackToMenu(true);
  }

  function handleBackToMenu() {
    setShowBackToMenu(false);
  }

  function handleSend() {
    const text = inputValue.trim();
    if (!text) return;
    setInputValue("");
    const { text: botText } = getBotResponse(text, lang);
    addMessages(text, botText);
    setShowBackToMenu(true);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      handleSend();
    }
  }

  const quickReplies = useMemo(
    () => (showBackToMenu ? [backLabel[lang]] : chatTopics[lang]),
    [showBackToMenu, lang],
  );

  return (
    <>
      {/* Floating chat button */}
      <button
        type="button"
        onClick={isOpen ? () => setIsOpen(false) : handleOpen}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gov-blue text-white text-2xl shadow-gov-lg flex items-center justify-center hover:bg-gov-dark transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gov-blue focus-visible:ring-offset-2"
        aria-label={
          isOpen ? "Close Sarkar Mitra chatbot" : "Open Sarkar Mitra chatbot"
        }
        data-ocid="chatbot.open_modal_button"
      >
        {isOpen ? "✕" : "💬"}
      </button>

      {/* Chat panel */}
      {isOpen && (
        <dialog
          aria-label="Sarkar Mitra chatbot"
          aria-modal="true"
          className="fixed z-50 bottom-24 right-6 w-96 max-w-[calc(100vw-1.5rem)] max-h-[600px] bg-white rounded-xl shadow-gov-lg flex flex-col overflow-hidden sm:bottom-24 sm:right-6 sm:rounded-xl bottom-0 right-0 sm:max-w-96"
          data-ocid="chatbot.dialog"
          style={{ maxHeight: "min(600px, calc(100dvh - 7rem))" }}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-gov-blue text-white flex-shrink-0">
            <div>
              <p className="font-bold text-sm">🤖 Sarkar Mitra</p>
              <p className="text-xs text-blue-200">Your GovGuide Assistant</p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-blue-700 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white text-white text-base"
              aria-label="Close chatbot"
              data-ocid="chatbot.close_button"
            >
              ✕
            </button>
          </div>

          {/* Messages area */}
          <div
            className="flex-1 overflow-y-auto px-4 py-3 space-y-3 bg-gray-50"
            aria-live="polite"
            aria-label="Chat messages"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${
                  msg.from === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[80%] px-3 py-2 rounded-xl text-sm leading-relaxed ${
                    msg.from === "user"
                      ? "bg-gov-blue text-white rounded-br-sm"
                      : "bg-white text-gray-800 shadow-sm border border-gray-100 rounded-bl-sm"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick replies */}
          <div className="px-3 py-2 flex flex-wrap gap-2 border-t border-gray-100 bg-white flex-shrink-0">
            {quickReplies.map((reply) => (
              <button
                key={reply}
                type="button"
                onClick={() =>
                  reply === backLabel[lang]
                    ? handleBackToMenu()
                    : handleTopicClick(reply)
                }
                className="px-3 py-1 text-xs font-medium bg-gov-panel text-gov-blue border border-gov-blue rounded-full hover:bg-gov-blue hover:text-white transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-gov-blue"
                data-ocid="chatbot.button"
              >
                {reply}
              </button>
            ))}
          </div>

          {/* Input bar */}
          <div className="flex items-center gap-2 px-3 py-3 border-t border-gray-100 bg-white flex-shrink-0">
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={
                lang === "en" ? "Type your question..." : "अपना प्रश्न लिखें..."
              }
              className="flex-1 px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-gov-blue transition-colors bg-gray-50"
              aria-label="Chat input"
              data-ocid="chatbot.input"
            />
            <button
              type="button"
              onClick={handleSend}
              disabled={!inputValue.trim()}
              className="w-9 h-9 flex items-center justify-center rounded-lg bg-gov-blue text-white hover:bg-gov-dark transition-colors disabled:opacity-40 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-gov-blue"
              aria-label="Send message"
              data-ocid="chatbot.submit_button"
            >
              ➤
            </button>
          </div>
        </dialog>
      )}
    </>
  );
}

// ─────────────────────────────────────────────
// Component: NavBar
// ─────────────────────────────────────────────
function NavBar({
  lang,
  setLang,
}: {
  lang: Lang;
  setLang: (l: Lang) => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const str = t[lang];

  const navLinks = [
    { label: str.navHome, section: "home" },
    { label: str.navServices, section: "services" },
    { label: str.navHelp, section: "help" },
    { label: str.navAbout, section: "about" },
  ];

  function handleNav(section: string) {
    scrollTo(section);
    setMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <nav
        className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <button
          type="button"
          onClick={() => handleNav("home")}
          className="flex items-center gap-2 text-gov-blue font-bold text-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-gov-blue rounded"
          data-ocid="nav.link"
          aria-label="GovGuide Portal — Go to Home"
        >
          <span aria-hidden="true">🏛️</span>
          <span>{str.portalName}</span>
        </button>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <button
              key={link.section}
              type="button"
              onClick={() => handleNav(link.section)}
              className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gov-blue transition-colors rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-gov-blue"
              data-ocid="nav.link"
            >
              {link.label}
            </button>
          ))}
          {/* Language toggle */}
          <button
            type="button"
            onClick={() => setLang(lang === "en" ? "hi" : "en")}
            className="ml-3 px-4 py-1.5 text-sm font-semibold border-2 border-gov-blue text-gov-blue rounded-full hover:bg-gov-blue hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gov-blue"
            data-ocid="nav.toggle"
            aria-label="Toggle language"
          >
            {str.langToggle}
          </button>
        </div>

        {/* Mobile: lang toggle + hamburger */}
        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={() => setLang(lang === "en" ? "hi" : "en")}
            className="px-3 py-1 text-xs font-semibold border-2 border-gov-blue text-gov-blue rounded-full hover:bg-gov-blue hover:text-white transition-colors focus:outline-none"
            data-ocid="nav.toggle"
            aria-label="Toggle language"
          >
            {str.langToggle}
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="p-2 rounded text-gov-blue hover:bg-gov-light focus:outline-none focus-visible:ring-2 focus-visible:ring-gov-blue"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            data-ocid="nav.toggle"
          >
            {menuOpen ? (
              <span className="text-xl leading-none">✕</span>
            ) : (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-lg">
          {navLinks.map((link) => (
            <button
              key={link.section}
              type="button"
              onClick={() => handleNav(link.section)}
              className="block w-full text-left px-6 py-3 text-sm font-medium text-gray-700 hover:bg-gov-light hover:text-gov-blue transition-colors"
              data-ocid="nav.link"
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}

// ─────────────────────────────────────────────
// Component: HeroSection
// ─────────────────────────────────────────────
function HeroSection({ lang }: { lang: Lang }) {
  const str = t[lang];
  return (
    <section
      id="home"
      className="hero-gradient text-white py-16 sm:py-24 px-4"
      aria-labelledby="hero-title"
    >
      <div className="max-w-4xl mx-auto text-center">
        <div className="text-5xl sm:text-6xl mb-4" aria-hidden="true">
          🏛️
        </div>
        <h1
          id="hero-title"
          className="text-3xl sm:text-5xl font-bold mb-4 tracking-tight"
        >
          {str.heroTitle}
        </h1>
        <p className="text-lg sm:text-xl text-blue-100 mb-12 max-w-2xl mx-auto leading-relaxed">
          {str.heroSubtitle}
        </p>

        {/* Benefit cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-2">
          <div
            className="benefit-card bg-white text-gray-800 rounded-lg p-5 text-left shadow-gov"
            data-ocid="home.card"
          >
            <div className="text-2xl mb-2" aria-hidden="true">
              ✅
            </div>
            <h2 className="font-bold text-gov-blue text-lg mb-1">
              {str.benefit1Title}
            </h2>
            <p className="text-sm text-gray-600">{str.benefit1Desc}</p>
          </div>
          <div
            className="benefit-card bg-white text-gray-800 rounded-lg p-5 text-left shadow-gov"
            data-ocid="home.card"
          >
            <div className="text-2xl mb-2" aria-hidden="true">
              🔍
            </div>
            <h2 className="font-bold text-gov-blue text-lg mb-1">
              {str.benefit2Title}
            </h2>
            <p className="text-sm text-gray-600">{str.benefit2Desc}</p>
          </div>
          <div
            className="benefit-card bg-white text-gray-800 rounded-lg p-5 text-left shadow-gov"
            data-ocid="home.card"
          >
            <div className="text-2xl mb-2" aria-hidden="true">
              🚫
            </div>
            <h2 className="font-bold text-gov-blue text-lg mb-1">
              {str.benefit3Title}
            </h2>
            <p className="text-sm text-gray-600">{str.benefit3Desc}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// Component: ServiceDetailPanel
// ─────────────────────────────────────────────
function ServiceDetailPanel({
  service,
  lang,
  onClose,
}: {
  service: Service;
  lang: Lang;
  onClose: () => void;
}) {
  const str = t[lang];
  const isHi = lang === "hi";

  return (
    <section
      className="service-panel detail-panel-border bg-white rounded-lg shadow-gov-lg overflow-hidden col-span-1 sm:col-span-2"
      data-ocid="services.panel"
      aria-label={isHi ? service.nameHi : service.nameEn}
    >
      {/* Panel header */}
      <div className="flex items-center justify-between px-6 py-4 bg-gov-panel border-b border-blue-100">
        <div className="flex items-center gap-3">
          <span className="text-3xl" aria-hidden="true">
            {service.icon}
          </span>
          <h3 className="font-bold text-gov-blue text-xl">
            {isHi ? service.nameHi : service.nameEn}
          </h3>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="px-3 py-1.5 text-sm font-medium text-gov-blue border border-gov-blue rounded hover:bg-gov-blue hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gov-blue"
          data-ocid="services.close_button"
          aria-label="Close service details"
        >
          {str.close}
        </button>
      </div>

      <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left: video + steps */}
        <div>
          {/* Video */}
          <h4 className="font-semibold text-gov-dark mb-3 text-base">
            🎬 {str.watchVideo}
          </h4>
          <div className="video-wrapper mb-6">
            <iframe
              src={service.video}
              title={`Tutorial: ${isHi ? service.nameHi : service.nameEn}`}
              allowFullScreen
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            />
          </div>

          {/* Steps */}
          <h4 className="font-semibold text-gov-dark mb-3 text-base">
            📝 {str.stepByStep}
          </h4>
          <ol className="space-y-2">
            {service.stepsEn.map((step, i) => (
              <li key={step} className="flex gap-3 text-sm text-gray-700">
                <span
                  className="flex-shrink-0 w-6 h-6 rounded-full bg-gov-blue text-white text-xs font-bold flex items-center justify-center mt-0.5"
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Right: documents + processing time */}
        <div>
          <h4 className="font-semibold text-gov-dark mb-3 text-base">
            📄 {str.requiredDocs}
          </h4>
          <ul className="space-y-2 mb-6">
            {(isHi ? service.documentsHi : service.documentsEn).map((doc) => (
              <li
                key={doc}
                className="flex items-start gap-2 text-sm text-gray-700"
              >
                <span
                  className="text-gov-blue font-bold mt-0.5"
                  aria-hidden="true"
                >
                  •
                </span>
                <span>{doc}</span>
              </li>
            ))}
          </ul>

          <h4 className="font-semibold text-gov-dark mb-3 text-base">
            ⏱️ {str.processingTime}
          </h4>
          <div className="info-box">
            <p className="text-gov-dark font-semibold text-sm">
              {isHi ? service.processingTimeHi : service.processingTimeEn}
            </p>
            <p className="text-gray-600 text-xs mt-1">{str.timeNote}</p>
          </div>

          {/* Quick tip box */}
          <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
            <p className="text-xs font-semibold text-amber-800 mb-1">
              💡 {str.proTip}
            </p>
            <p className="text-xs text-amber-700">{str.proTipText}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// Component: ServicesSection
// ─────────────────────────────────────────────
function ServicesSection({ lang }: { lang: Lang }) {
  const str = t[lang];
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const isHi = lang === "hi";

  const filteredServices = useMemo(() => {
    const q = search.toLowerCase();
    return services.filter(
      (s) =>
        s.nameEn.toLowerCase().includes(q) ||
        s.nameHi.includes(q) ||
        s.descEn.toLowerCase().includes(q),
    );
  }, [search]);

  const selectedService = services.find((s) => s.id === selectedId) ?? null;

  function handleCardClick(id: string) {
    setSelectedId((prev) => (prev === id ? null : id));
  }

  return (
    <section
      id="services"
      className="py-16 px-4 bg-background"
      aria-labelledby="services-title"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-10">
          <h2
            id="services-title"
            className="text-3xl font-bold text-gov-dark mb-2"
          >
            {str.servicesTitle}
          </h2>
          <div className="w-16 h-1 bg-gov-gold mx-auto rounded-full" />
        </div>

        {/* Search bar */}
        <div className="max-w-md mx-auto mb-10">
          <div className="relative">
            <span
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg"
              aria-hidden="true"
            >
              🔍
            </span>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={str.searchPlaceholder}
              className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-lg text-sm focus:outline-none focus:border-gov-blue transition-colors bg-white shadow-xs"
              aria-label={str.searchPlaceholder}
              data-ocid="services.search_input"
            />
          </div>
        </div>

        {/* Service cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
          {filteredServices.length === 0 && (
            <div
              className="col-span-2 text-center py-12 text-gray-500"
              data-ocid="services.empty_state"
            >
              <span className="text-4xl block mb-3" aria-hidden="true">
                🔎
              </span>
              {str.noResults}
            </div>
          )}
          {filteredServices.map((service, idx) => (
            <article
              key={service.id}
              className={`bg-white rounded-lg shadow-gov border-2 transition-all cursor-pointer hover:shadow-gov-lg hover:-translate-y-0.5 ${
                selectedId === service.id
                  ? "border-gov-blue"
                  : "border-transparent"
              }`}
              data-ocid={`services.item.${idx + 1}`}
            >
              <div className="p-5">
                <div className="flex items-start gap-4 mb-3">
                  <span className="text-4xl" aria-hidden="true">
                    {service.icon}
                  </span>
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900 text-base mb-1">
                      {isHi ? service.nameHi : service.nameEn}
                    </h3>
                    <p className="text-sm text-gray-500 leading-relaxed">
                      {isHi ? service.descHi : service.descEn}
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <span className="text-xs text-gray-400 font-medium">
                    ⏱️{" "}
                    {isHi ? service.processingTimeHi : service.processingTimeEn}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCardClick(service.id)}
                    className={`px-4 py-1.5 text-sm font-semibold rounded transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gov-blue ${
                      selectedId === service.id
                        ? "bg-gov-blue text-white"
                        : "bg-gov-panel text-gov-blue hover:bg-gov-blue hover:text-white"
                    }`}
                    aria-expanded={selectedId === service.id}
                    data-ocid="services.button"
                  >
                    {selectedId === service.id ? str.close : str.learnMore}
                  </button>
                </div>
              </div>
            </article>
          ))}

          {/* Service detail panel spans full width below cards */}
          {selectedService && (
            <ServiceDetailPanel
              service={selectedService}
              lang={lang}
              onClose={() => setSelectedId(null)}
            />
          )}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// Component: HelpSection
// ─────────────────────────────────────────────
function HelpSection({ lang }: { lang: Lang }) {
  const str = t[lang];

  const helpCards = [
    {
      icon: "❌",
      title: str.help1Title,
      desc: str.help1Desc,
      ocid: "help.item.1",
    },
    {
      icon: "📁",
      title: str.help2Title,
      desc: str.help2Desc,
      ocid: "help.item.2",
    },
    {
      icon: "⏳",
      title: str.help3Title,
      desc: str.help3Desc,
      ocid: "help.item.3",
    },
  ];

  return (
    <section
      id="help"
      className="py-16 px-4 bg-gov-light"
      aria-labelledby="help-title"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h2 id="help-title" className="text-3xl font-bold text-gov-dark mb-2">
            {str.helpTitle}
          </h2>
          <div className="w-16 h-1 bg-gov-gold mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {helpCards.map((card) => (
            <div
              key={card.ocid}
              className="bg-white rounded-lg p-6 shadow-gov border border-gray-100 hover:shadow-gov-lg transition-shadow"
              data-ocid={card.ocid}
            >
              <div className="text-4xl mb-4" aria-hidden="true">
                {card.icon}
              </div>
              <h3 className="font-bold text-gray-900 text-base mb-2">
                {card.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {card.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Helpline callout */}
        <div className="mt-10 bg-gov-blue rounded-xl p-6 text-center text-white">
          <p className="text-sm font-medium mb-1 opacity-80">
            {str.needMoreHelp}
          </p>
          <p className="text-2xl font-bold">📞 1800-120-8040</p>
          <p className="text-sm opacity-70 mt-1">{str.tollfree}</p>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// Component: AboutSection
// ─────────────────────────────────────────────
function AboutSection({ lang }: { lang: Lang }) {
  const str = t[lang];
  const [showHelpline, setShowHelpline] = useState(false);

  const stats = [
    { value: "25+", label: str.statLabel1 },
    { value: "100%", label: str.statLabel2 },
    { value: "0", label: str.statLabel3 },
  ];

  return (
    <section
      id="about"
      className="py-16 px-4 bg-white"
      aria-labelledby="about-title"
    >
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <h2
            id="about-title"
            className="text-3xl font-bold text-gov-dark mb-2"
          >
            {str.aboutTitle}
          </h2>
          <div className="w-16 h-1 bg-gov-gold mx-auto rounded-full" />
        </div>

        <div className="space-y-5 text-gray-700 leading-relaxed text-sm sm:text-base">
          <p>{str.aboutP1}</p>
          <p>{str.aboutP2}</p>
          <p>{str.aboutP3}</p>
        </div>

        {/* Stats row */}
        <div className="mt-10 grid grid-cols-3 gap-4 text-center">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-gov-light rounded-lg p-4 border border-gray-200"
            >
              <div className="text-2xl font-bold text-gov-blue">
                {stat.value}
              </div>
              <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Helpline button */}
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => {
              setShowHelpline((v) => !v);
              if (!showHelpline) {
                window.alert(str.helplineAlert);
              }
            }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-gov-blue text-white font-semibold rounded-lg hover:bg-gov-dark transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gov-blue"
            data-ocid="about.primary_button"
          >
            {str.helplineBtn}
          </button>
          {showHelpline && (
            <p
              className="mt-3 text-gov-blue font-semibold text-sm"
              aria-live="polite"
            >
              📞 1800-120-8040
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// Component: Footer
// ─────────────────────────────────────────────
function Footer({ lang }: { lang: Lang }) {
  const str = t[lang];
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gov-dark text-white py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <p className="font-bold text-base">
              🏛️ {str.footerCopyright.replace("2025", String(year))}
            </p>
            <p className="text-xs text-blue-200 mt-1">{str.footerDisclaimer}</p>
          </div>

          <button
            type="button"
            onClick={() => scrollTo("home")}
            className="text-sm font-medium text-blue-200 hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded px-2 py-1"
            data-ocid="nav.link"
            aria-label="Back to top"
          >
            {str.backToTop}
          </button>
        </div>

        <div className="mt-6 pt-4 border-t border-blue-800 text-center">
          <p className="text-xs text-blue-300">
            © {year}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-white transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

// ─────────────────────────────────────────────
// Root App
// ─────────────────────────────────────────────
export default function App() {
  const [lang, setLang] = useState<Lang>("en");

  return (
    <div className="min-h-screen flex flex-col">
      <NavBar lang={lang} setLang={setLang} />
      <main className="flex-1">
        <HeroSection lang={lang} />
        <ServicesSection lang={lang} />
        <HelpSection lang={lang} />
        <AboutSection lang={lang} />
      </main>
      <Footer lang={lang} />
      <Chatbot lang={lang} />
    </div>
  );
}
