import { createContext, createElement, useContext, useMemo, useState, type ReactNode } from "react";

export type Language = "en" | "hi" | "fr" | "de" | "es" | "it" | "pt" | "ja" | "ko" | "zh";
export type Currency = "INR" | "USD" | "GBP" | "EUR" | "JPY" | "KRW" | "CAD" | "AUD" | "AED" | "SGD";

export const languages: { code: Language; label: string; short: string }[] = [
  { code: "en", label: "English", short: "EN" },
  { code: "hi", label: "हिन्दी", short: "HI" },
  { code: "fr", label: "Français", short: "FR" },
  { code: "de", label: "Deutsch", short: "DE" },
  { code: "es", label: "Español", short: "ES" },
  { code: "it", label: "Italiano", short: "IT" },
  { code: "pt", label: "Português", short: "PT" },
  { code: "ja", label: "日本語", short: "JA" },
  { code: "ko", label: "한국어", short: "KO" },
  { code: "zh", label: "中文", short: "ZH" },
];

export const currencies: { code: Currency; label: string; symbol: string }[] = [
  { code: "INR", label: "INR", symbol: "₹" },
  { code: "USD", label: "USD", symbol: "$" },
  { code: "GBP", label: "GBP", symbol: "£" },
  { code: "EUR", label: "EUR", symbol: "€" },
  { code: "JPY", label: "JPY", symbol: "¥" },
  { code: "KRW", label: "KRW", symbol: "₩" },
  { code: "CAD", label: "CAD", symbol: "$" },
  { code: "AUD", label: "AUD", symbol: "$" },
  { code: "AED", label: "AED", symbol: "د.إ" },
  { code: "SGD", label: "SGD", symbol: "$" },
];

export type TranslationKey = keyof typeof english;

type TranslationSet = Partial<Record<TranslationKey, string>>;

const english = {
  skip: "Skip to content",
  navHome: "Home", navWork: "Work", navDemos: "Demos", navServices: "Services", navAbout: "About", navFaq: "FAQ", navContact: "Contact", navTalk: "Let's Talk",
  language: "Language", currency: "Currency", changeLanguageCurrency: "Change language and currency", filterDemos: "Filter demos by category", namePlaceholder: "Your name", emailPlaceholder: "you@email.com", entrySequence: "Entry sequence", ready: "READY.", builtBy: "BUILT BY ANSH", loadingTagline: "Design • Code • Experience",
  available: "Currently taking on new projects", unavailable: "Currently unavailable for new projects",
  heroEyebrow: "Available for select projects / 2026", heroTitle: "Digital work", heroTitleSecond: "with a point of view.",
  heroDescription: "I design and build websites and interactive digital experiences for businesses, creators, and people with something worth putting online.", heroWork: "See My Work", designBuild: "Design + build", scrollExplore: "Scroll to explore",
  workEyebrow: "My Work", workTitle: "Things I've Built", workDescription: "Projects I've created to explore design and code — not client work, just proof I can build.", selectedWork: "Selected work", viewAll: "View all projects", openDemo: "Open demo", noDemos: "No demos in this category yet.", demoEyebrow: "Demo Websites", demoTitle: "Four directions, one craft.", demoDescription: "A set of original concepts exploring how identity, motion, and interaction change with the project.", demoIndex: "Scroll through the index", demoOpen: "Open what catches you", interactiveConcept: "Interactive concept", likeWhat: "Like what you see?", createSpecific: "I can create something specific to your business, brand, or idea.", buildYours: "Let's Build Yours", featured: "Featured / 01",
  servicesEyebrow: "Services", servicesTitle: "What I Can Build", business: "Business Websites", businessDescription: "A clean website for your business so people can easily understand what you do and how to contact you.", landing: "Landing Pages", landingDescription: "A focused page for a product, service, event, or idea — built to get one thing across clearly.", portfolio: "Portfolio Websites", portfolioDescription: "Personal websites for creators, freelancers, students, and professionals who want to be found.", custom: "Custom Websites", customDescription: "Something more unique? We can build the design around your idea from the ground up.",
  processEyebrow: "Process", processTitle: "How It Works", processDescription: "A simple, five-step process — designed so you always know what happens next.",
  step1: "Tell Me Your Idea", step1d: "You tell me what you need, show me examples you like, and explain what you're trying to achieve.", step2: "We Figure Out The Design", step2d: "I'll create the structure and visual direction for the website.", step3: "I Build It", step3d: "I turn the design into a responsive, working website.", step4: "You Review It", step4d: "You tell me what you'd like changed and I'll make the agreed adjustments.", step5: "Launch", step5d: "Once everything looks good, the website is ready to go live.",
  pricingEyebrow: "Pricing", pricingTitle: "A clear place to start", startingPoint: "Starting point", websitesStarting: "Websites starting at", pricingDescription: "Every project is different. Final pricing is negotiable based on scope, functionality, complexity, and timeline.", tellIdea: "Tell me your idea",
  whyEyebrow: "Why Me", whyTitle: "Why Work With Me?", careTitle: "I Actually Care About The Design", careDescription: "I like paying attention to the small details that make a website feel polished.", genericTitle: "Your Website Won't Be A Generic Template", genericDescription: "I'll build the design around what you're trying to achieve.", directTitle: "You Can Talk To Me Directly", directDescription: "No complicated agency process. You can simply explain what you want.", reputationTitle: "I'm Building My Reputation", reputationDescription: "Because I'm growing my portfolio, I'm focused on doing good work and making every project count.",
  aboutEyebrow: "About", aboutText: "Hey, I'm {name} — I design and build websites, and I'm currently growing my portfolio. Open to taking on new projects.",
  faqEyebrow: "FAQ", faqTitle: "Questions You Might Have", faq1q: "I don't know exactly what I want. Can you help?", faq1a: "Yes — that's normal. We'll talk through what you're trying to achieve, I'll show you some directions, and we'll figure out the details together.", faq2q: "How much does a website cost?", faq2a: "Projects start at {price}, with final pricing negotiated based on scope and requirements.", faq3q: "How long will my website take?", faq3a: "Most simple sites take 1–2 weeks. Larger or more custom projects take longer. I'll give you a realistic timeline once I understand the scope.", faq4q: "Can I show you another website I like?", faq4a: "Definitely — that's really helpful. Send me links or screenshots of anything you like and I'll use them as a starting point for the design direction.", faq5q: "Can you add animations?", faq5a: "Yes. I like using motion where it makes sense — scroll effects, hover interactions, smooth transitions — without overdoing it.", faq6q: "Can you help me put the website online?", faq6a: "Yes, I'll help you get it live, including domain setup and hosting if you need guidance there.", faq7q: "What happens after I contact you?", faq7a: "I'll reply and ask a few questions about your idea. If it's a good fit, I'll put together a plan and a price before any work starts.",
  contactEyebrow: "Contact", contactTitle: "Have an idea? Tell me about it.", contactDescription: "You don't need a perfect plan. Just tell me what you're thinking and we can figure out the rest.", preferMessaging: "Prefer messaging?", name: "Name", email: "Email", websiteType: "What kind of website do you need?", websitePlaceholder: "e.g. business website, portfolio, landing page", budget: "Budget (optional)", budgetPlaceholder: "Optional — a range is fine", details: "Tell me about your idea", detailsPlaceholder: "What are you trying to build?", copyNote: "This copies your message and opens Instagram — you'll paste it into the DM yourself.", sendInstagram: "Send to Instagram", sending: "Sending...", messageCopied: "Message copied", openingInstagram: "Opening Instagram… paste your message into the DM and hit send.", copyFailed: "Couldn't copy automatically", copyManually: "Please copy your message manually below — Instagram will still open.", messageLabel: "Your message — copy this manually", instagram: "Instagram",
  finalTitle: "Maybe your next website could be the next project here.", finalDescription: "Have an idea you've been putting off? Let's talk about it.", finalButton: "Start A Conversation", footerDescription: "Designing and building websites.", loadingDemo: "Loading demo...", loading: "Loading...",
} as const;

const overrides: Record<Exclude<Language, "en">, TranslationSet> = {
  hi: { navHome: "होम", navWork: "काम", navDemos: "डेमो", navServices: "सेवाएं", navAbout: "परिचय", navFaq: "सामान्य प्रश्न", navContact: "संपर्क", navTalk: "बात करें", language: "भाषा", currency: "मुद्रा", heroTitle: "डिजिटल काम", heroTitleSecond: "एक अलग नज़रिए के साथ।", heroDescription: "मैं व्यवसायों, क्रिएटर्स और ऑनलाइन पहचान बनाने वाले लोगों के लिए वेबसाइट और इंटरैक्टिव डिजिटल अनुभव बनाता हूं।", heroWork: "मेरा काम देखें", available: "फिलहाल नए प्रोजेक्ट ले रहा हूं", unavailable: "फिलहाल नए प्रोजेक्ट उपलब्ध नहीं हैं", workEyebrow: "मेरा काम", workTitle: "जो मैंने बनाया है", demoEyebrow: "डेमो वेबसाइट्स", demoTitle: "चार दिशाएं, एक हुनर।", servicesEyebrow: "सेवाएं", servicesTitle: "मैं क्या बना सकता हूं", processEyebrow: "प्रक्रिया", processTitle: "यह कैसे काम करता है", pricingEyebrow: "कीमत", pricingTitle: "शुरुआत के लिए स्पष्ट कीमत", startingPoint: "शुरुआती कीमत", websitesStarting: "वेबसाइट की शुरुआत", pricingDescription: "हर प्रोजेक्ट अलग होता है। अंतिम कीमत दायरे, सुविधाओं, जटिलता और समय के अनुसार तय होती है।", tellIdea: "अपना विचार बताएं", faqEyebrow: "सामान्य प्रश्न", faqTitle: "आपके संभावित सवाल", contactEyebrow: "संपर्क", contactTitle: "कोई विचार है? मुझे बताएं।", contactDescription: "आपको पूरी योजना की जरूरत नहीं है। बस अपना विचार बताएं, बाकी हम साथ तय करेंगे।", name: "नाम", email: "ईमेल", budget: "बजट (वैकल्पिक)", details: "अपने विचार के बारे में बताएं", sendInstagram: "Instagram पर भेजें", finalButton: "बातचीत शुरू करें", footerDescription: "वेबसाइट डिजाइन और निर्माण।" },
  fr: { navHome: "Accueil", navWork: "Projets", navDemos: "Démos", navServices: "Services", navAbout: "À propos", navFaq: "FAQ", navContact: "Contact", navTalk: "Parlons-en", language: "Langue", currency: "Devise", heroTitle: "Des créations", heroTitleSecond: "avec un point de vue.", heroDescription: "Je conçois et développe des sites et expériences numériques interactives pour les entreprises, les créateurs et les projets qui méritent d'être en ligne.", heroWork: "Voir mes projets", available: "J'accepte actuellement de nouveaux projets", unavailable: "Je ne suis actuellement pas disponible pour de nouveaux projets", workEyebrow: "Mes projets", workTitle: "Ce que j'ai créé", demoEyebrow: "Sites démo", demoTitle: "Quatre directions, un même savoir-faire.", servicesEyebrow: "Services", servicesTitle: "Ce que je peux créer", processEyebrow: "Processus", processTitle: "Comment ça marche", pricingEyebrow: "Tarifs", pricingTitle: "Un point de départ clair", startingPoint: "Point de départ", websitesStarting: "Sites à partir de", pricingDescription: "Chaque projet est différent. Le prix final est négocié selon le périmètre, les fonctionnalités, la complexité et les délais.", tellIdea: "Parlez-moi de votre idée", faqEyebrow: "FAQ", faqTitle: "Vos questions", contactEyebrow: "Contact", contactTitle: "Une idée ? Parlons-en.", contactDescription: "Pas besoin d'avoir un plan parfait. Dites-moi simplement ce que vous imaginez et nous verrons la suite.", name: "Nom", email: "E-mail", budget: "Budget (facultatif)", details: "Parlez-moi de votre idée", sendInstagram: "Envoyer sur Instagram", finalButton: "Démarrer une conversation", footerDescription: "Conception et développement de sites web." },
  de: { navHome: "Start", navWork: "Arbeiten", navDemos: "Demos", navServices: "Leistungen", navAbout: "Über mich", navFaq: "FAQ", navContact: "Kontakt", navTalk: "Sprechen wir", language: "Sprache", currency: "Währung", heroTitle: "Digitale Arbeit", heroTitleSecond: "mit eigener Perspektive.", heroDescription: "Ich gestalte und entwickle Websites und interaktive digitale Erlebnisse für Unternehmen, Kreative und Menschen mit etwas, das online gehört werden sollte.", heroWork: "Meine Arbeit ansehen", available: "Ich nehme derzeit neue Projekte an", unavailable: "Ich bin derzeit nicht für neue Projekte verfügbar", workEyebrow: "Meine Arbeit", workTitle: "Was ich gebaut habe", demoEyebrow: "Demo-Websites", demoTitle: "Vier Richtungen, ein Anspruch.", servicesEyebrow: "Leistungen", servicesTitle: "Was ich bauen kann", processEyebrow: "Prozess", processTitle: "So funktioniert es", pricingEyebrow: "Preise", pricingTitle: "Ein klarer Ausgangspunkt", startingPoint: "Ausgangspunkt", websitesStarting: "Websites ab", pricingDescription: "Jedes Projekt ist anders. Der endgültige Preis wird nach Umfang, Funktionen, Komplexität und Zeitplan vereinbart.", tellIdea: "Erzähl mir von deiner Idee", faqEyebrow: "FAQ", faqTitle: "Ihre Fragen", contactEyebrow: "Kontakt", contactTitle: "Eine Idee? Erzähl mir davon.", contactDescription: "Du brauchst keinen perfekten Plan. Erzähl mir einfach, was du vorhast, und wir finden den Rest gemeinsam heraus.", name: "Name", email: "E-Mail", budget: "Budget (optional)", details: "Erzähl mir von deiner Idee", sendInstagram: "An Instagram senden", finalButton: "Gespräch beginnen", footerDescription: "Websites gestalten und entwickeln." },
  es: { navHome: "Inicio", navWork: "Trabajo", navDemos: "Demos", navServices: "Servicios", navAbout: "Sobre mí", navFaq: "FAQ", navContact: "Contacto", navTalk: "Hablemos", language: "Idioma", currency: "Moneda", heroTitle: "Trabajo digital", heroTitleSecond: "con una perspectiva propia.", heroDescription: "Diseño y desarrollo sitios web y experiencias digitales interactivas para negocios, creadores y personas con algo valioso que compartir en internet.", heroWork: "Ver mi trabajo", available: "Acepto nuevos proyectos", unavailable: "Ahora no estoy disponible para nuevos proyectos", workEyebrow: "Mi trabajo", workTitle: "Lo que he creado", demoEyebrow: "Sitios demo", demoTitle: "Cuatro direcciones, un mismo oficio.", servicesEyebrow: "Servicios", servicesTitle: "Lo que puedo crear", processEyebrow: "Proceso", processTitle: "Cómo funciona", pricingEyebrow: "Precios", pricingTitle: "Un punto de partida claro", startingPoint: "Punto de partida", websitesStarting: "Sitios web desde", pricingDescription: "Cada proyecto es diferente. El precio final se negocia según el alcance, las funciones, la complejidad y el calendario.", tellIdea: "Cuéntame tu idea", faqEyebrow: "FAQ", faqTitle: "Preguntas frecuentes", contactEyebrow: "Contacto", contactTitle: "¿Tienes una idea? Cuéntamela.", contactDescription: "No necesitas un plan perfecto. Cuéntame qué tienes en mente y veremos el resto juntos.", name: "Nombre", email: "Correo electrónico", budget: "Presupuesto (opcional)", details: "Cuéntame tu idea", sendInstagram: "Enviar a Instagram", finalButton: "Iniciar una conversación", footerDescription: "Diseño y desarrollo de sitios web." },
  it: { navHome: "Home", navWork: "Lavori", navDemos: "Demo", navServices: "Servizi", navAbout: "Chi sono", navFaq: "FAQ", navContact: "Contatti", navTalk: "Parliamone", language: "Lingua", currency: "Valuta", heroTitle: "Lavoro digitale", heroTitleSecond: "con un punto di vista.", heroDescription: "Progetto e sviluppo siti web ed esperienze digitali interattive per aziende, creativi e persone con qualcosa di importante da portare online.", heroWork: "Guarda i miei lavori", available: "Accetto nuovi progetti", unavailable: "Al momento non sono disponibile per nuovi progetti", workEyebrow: "I miei lavori", workTitle: "Quello che ho creato", demoEyebrow: "Siti demo", demoTitle: "Quattro direzioni, un solo mestiere.", servicesEyebrow: "Servizi", servicesTitle: "Cosa posso creare", processEyebrow: "Processo", processTitle: "Come funziona", pricingEyebrow: "Prezzi", pricingTitle: "Un punto di partenza chiaro", startingPoint: "Punto di partenza", websitesStarting: "Siti web a partire da", pricingDescription: "Ogni progetto è diverso. Il prezzo finale viene concordato in base ad ambito, funzionalità, complessità e tempistiche.", tellIdea: "Raccontami la tua idea", faqEyebrow: "FAQ", faqTitle: "Le tue domande", contactEyebrow: "Contatti", contactTitle: "Hai un'idea? Raccontamela.", contactDescription: "Non serve un piano perfetto. Raccontami cosa hai in mente e penseremo insieme al resto.", name: "Nome", email: "Email", budget: "Budget (facoltativo)", details: "Parlami della tua idea", sendInstagram: "Invia su Instagram", finalButton: "Inizia una conversazione", footerDescription: "Progettazione e sviluppo di siti web." },
  pt: { navHome: "Início", navWork: "Trabalho", navDemos: "Demos", navServices: "Serviços", navAbout: "Sobre", navFaq: "FAQ", navContact: "Contato", navTalk: "Vamos conversar", language: "Idioma", currency: "Moeda", heroTitle: "Trabalho digital", heroTitleSecond: "com um ponto de vista.", heroDescription: "Crio sites e experiências digitais interativas para empresas, criadores e pessoas com algo que merece estar online.", heroWork: "Ver meu trabalho", available: "Aceito novos projetos", unavailable: "No momento não estou disponível para novos projetos", workEyebrow: "Meu trabalho", workTitle: "O que eu criei", demoEyebrow: "Sites demo", demoTitle: "Quatro direções, um só cuidado.", servicesEyebrow: "Serviços", servicesTitle: "O que posso criar", processEyebrow: "Processo", processTitle: "Como funciona", pricingEyebrow: "Preços", pricingTitle: "Um ponto de partida claro", startingPoint: "Ponto de partida", websitesStarting: "Sites a partir de", pricingDescription: "Cada projeto é diferente. O preço final é negociado conforme escopo, funcionalidades, complexidade e prazo.", tellIdea: "Conte sua ideia", faqEyebrow: "FAQ", faqTitle: "Suas dúvidas", contactEyebrow: "Contato", contactTitle: "Tem uma ideia? Conte para mim.", contactDescription: "Você não precisa ter um plano perfeito. Conte o que está imaginando e descobriremos o resto juntos.", name: "Nome", email: "E-mail", budget: "Orçamento (opcional)", details: "Conte sobre sua ideia", sendInstagram: "Enviar para o Instagram", finalButton: "Começar uma conversa", footerDescription: "Design e desenvolvimento de sites." },
  ja: { navHome: "ホーム", navWork: "制作実績", navDemos: "デモ", navServices: "サービス", navAbout: "私について", navFaq: "FAQ", navContact: "お問い合わせ", navTalk: "相談する", language: "言語", currency: "通貨", heroTitle: "デジタル作品", heroTitleSecond: "独自の視点で。", heroDescription: "ビジネスやクリエイター、オンラインで届けたいものがある人のために、ウェブサイトとインタラクティブな体験を設計・制作します。", heroWork: "制作実績を見る", available: "新しいプロジェクトを受付中です", unavailable: "現在、新しいプロジェクトは受付していません", workEyebrow: "制作実績", workTitle: "これまでに作ったもの", demoEyebrow: "デモサイト", demoTitle: "4つの方向性、ひとつの技術。", servicesEyebrow: "サービス", servicesTitle: "制作できるもの", processEyebrow: "プロセス", processTitle: "進め方", pricingEyebrow: "料金", pricingTitle: "明確なスタート価格", startingPoint: "スタート価格", websitesStarting: "ウェブサイトは", pricingDescription: "プロジェクトごとに内容は異なります。範囲、機能、複雑さ、納期に応じて最終料金をご相談します。", tellIdea: "アイデアを聞かせてください", faqEyebrow: "FAQ", faqTitle: "よくある質問", contactEyebrow: "お問い合わせ", contactTitle: "アイデアを聞かせてください。", contactDescription: "完璧な計画は必要ありません。考えていることを教えてください。", name: "お名前", email: "メールアドレス", budget: "予算（任意）", details: "アイデアについて", sendInstagram: "Instagramへ送る", finalButton: "相談を始める", footerDescription: "ウェブサイトのデザインと制作。" },
  ko: { navHome: "홈", navWork: "작업", navDemos: "데모", navServices: "서비스", navAbout: "소개", navFaq: "FAQ", navContact: "문의", navTalk: "이야기하기", language: "언어", currency: "통화", heroTitle: "디지털 작업", heroTitleSecond: "관점이 있는 작업.", heroDescription: "비즈니스와 크리에이터, 온라인에 보여줄 가치가 있는 사람들을 위해 웹사이트와 인터랙티브 디지털 경험을 디자인하고 만듭니다.", heroWork: "작업 보기", available: "새 프로젝트를 받고 있습니다", unavailable: "현재 새 프로젝트를 받고 있지 않습니다", workEyebrow: "나의 작업", workTitle: "제가 만든 것들", demoEyebrow: "데모 웹사이트", demoTitle: "네 가지 방향, 하나의 완성도.", servicesEyebrow: "서비스", servicesTitle: "만들 수 있는 것", processEyebrow: "프로세스", processTitle: "진행 방식", pricingEyebrow: "가격", pricingTitle: "명확한 시작 가격", startingPoint: "시작 가격", websitesStarting: "웹사이트 시작가", pricingDescription: "프로젝트마다 다릅니다. 범위, 기능, 복잡도와 일정에 따라 최종 가격을 협의합니다.", tellIdea: "아이디어를 알려주세요", faqEyebrow: "FAQ", faqTitle: "궁금한 점", contactEyebrow: "문의", contactTitle: "아이디어가 있나요? 이야기해 주세요.", contactDescription: "완벽한 계획은 필요 없습니다. 생각을 알려주시면 나머지는 함께 정리하겠습니다.", name: "이름", email: "이메일", budget: "예산 (선택)", details: "아이디어를 알려주세요", sendInstagram: "Instagram으로 보내기", finalButton: "대화 시작하기", footerDescription: "웹사이트 디자인과 개발." },
  zh: { navHome: "首页", navWork: "作品", navDemos: "演示", navServices: "服务", navAbout: "关于", navFaq: "常见问题", navContact: "联系", navTalk: "聊聊", language: "语言", currency: "货币", heroTitle: "数字作品", heroTitleSecond: "拥有自己的观点。", heroDescription: "我为企业、创作者以及有值得在线分享内容的人设计并开发网站和互动数字体验。", heroWork: "查看作品", available: "目前接受新项目", unavailable: "目前暂不接受新项目", workEyebrow: "我的作品", workTitle: "我做过的项目", demoEyebrow: "演示网站", demoTitle: "四种方向，同一种用心。", servicesEyebrow: "服务", servicesTitle: "我可以打造什么", processEyebrow: "流程", processTitle: "合作方式", pricingEyebrow: "价格", pricingTitle: "清晰的起始价格", startingPoint: "起始价格", websitesStarting: "网站起价", pricingDescription: "每个项目都不同。最终价格会根据范围、功能、复杂程度和时间安排协商确定。", tellIdea: "告诉我你的想法", faqEyebrow: "常见问题", faqTitle: "你可能想了解的事", contactEyebrow: "联系", contactTitle: "有想法吗？告诉我。", contactDescription: "不需要完美的计划。告诉我你的想法，我们一起确定接下来的方向。", name: "姓名", email: "邮箱", budget: "预算（可选）", details: "介绍一下你的想法", sendInstagram: "发送到 Instagram", finalButton: "开始交流", footerDescription: "网站设计与开发。" },
};

const languageByRegion: Record<string, Language> = { FR: "fr", DE: "de", ES: "es", IT: "it", PT: "pt", JP: "ja", KR: "ko", CN: "zh", TW: "zh", HK: "zh" };
const currencyByRegion: Record<string, Currency> = { IN: "INR", US: "USD", GB: "GBP", FR: "EUR", DE: "EUR", ES: "EUR", IT: "EUR", PT: "EUR", JP: "JPY", KR: "KRW", CA: "CAD", AU: "AUD", AE: "AED", SG: "SGD" };
const supportedLanguages = new Set<Language>(languages.map(({ code }) => code));
const supportedCurrencies = new Set<Currency>(currencies.map(({ code }) => code));

function browserLocale(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().locale || navigator.language || "en-US";
  } catch {
    return "en-US";
  }
}

function detectRegion(locale: string): string {
  const parts = locale.replace("_", "-").split("-");
  return parts[1]?.toUpperCase() ?? (parts[0].toLowerCase() === "en" ? "US" : "");
}

function detectLanguage(locale: string, region: string): Language {
  const browserLanguage = locale.split("-")[0].toLowerCase() as Language;
  if (supportedLanguages.has(browserLanguage)) return browserLanguage;
  return languageByRegion[region] ?? "en";
}

function readPreference(key: string): string | null {
  try { return localStorage.getItem(key); } catch { return null; }
}

function initialPreferences(): { language: Language; currency: Currency } {
  const locale = browserLocale();
  const region = detectRegion(locale);
  const savedLanguage = readPreference("preferredLanguage") as Language | null;
  const savedCurrency = readPreference("preferredCurrency") as Currency | null;
  return {
    language: savedLanguage && supportedLanguages.has(savedLanguage) ? savedLanguage : detectLanguage(locale, region),
    currency: savedCurrency && supportedCurrencies.has(savedCurrency) ? savedCurrency : currencyByRegion[region] ?? "INR",
  };
}

const ratesFromINR: Record<Currency, number> = { INR: 1, USD: 0.012, GBP: 0.0095, EUR: 0.011, JPY: 1.75, KRW: 16.2, CAD: 0.016, AUD: 0.018, AED: 0.044, SGD: 0.016 };
const localesByCurrency: Record<Currency, string> = { INR: "en-IN", USD: "en-US", GBP: "en-GB", EUR: "de-DE", JPY: "ja-JP", KRW: "ko-KR", CAD: "en-CA", AUD: "en-AU", AED: "ar-AE", SGD: "en-SG" };

function formatCurrency(amountInINR: number, currency: Currency): string {
  try {
    return new Intl.NumberFormat(localesByCurrency[currency], { style: "currency", currency, maximumFractionDigits: currency === "JPY" || currency === "KRW" ? 0 : 0 }).format(Math.round(amountInINR * ratesFromINR[currency]));
  } catch {
    return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(amountInINR);
  }
}

interface LocalizationContextValue {
  language: Language;
  currency: Currency;
  setLanguage: (language: Language) => void;
  setCurrency: (currency: Currency) => void;
  formatPrice: (amountInINR: number) => string;
  t: (key: TranslationKey, values?: Record<string, string>) => string;
}

const LocalizationContext = createContext<LocalizationContextValue | null>(null);

export function LocalizationProvider({ children }: { children: ReactNode }) {
  const initial = useMemo(initialPreferences, []);
  const [language, setLanguageState] = useState<Language>(initial.language);
  const [currency, setCurrencyState] = useState<Currency>(initial.currency);
  const setLanguage = (value: Language) => { setLanguageState(value); try { localStorage.setItem("preferredLanguage", value); } catch { /* preferences are optional */ } };
  const setCurrency = (value: Currency) => { setCurrencyState(value); try { localStorage.setItem("preferredCurrency", value); } catch { /* preferences are optional */ } };
  const value = useMemo(() => ({ language, currency, setLanguage, setCurrency, formatPrice: (amount: number) => formatCurrency(amount, currency), t: (key: TranslationKey, values?: Record<string, string>) => { let text = language === "en" ? english[key] : overrides[language]?.[key] ?? english[key]; for (const [name, replacement] of Object.entries(values ?? {})) text = text.replace(`{${name}}`, replacement); return text; } }), [language, currency]);
  return createElement(LocalizationContext.Provider, { value }, children);
}

export function useLocalization(): LocalizationContextValue {
  const context = useContext(LocalizationContext);
  if (!context) throw new Error("useLocalization must be used within LocalizationProvider");
  return context;
}

export function getLanguageLabel(language: Language): string { return languages.find((item) => item.code === language)?.label ?? "English"; }
export function getCurrencyLabel(currency: Currency): string { const item = currencies.find((entry) => entry.code === currency); return item ? `${item.symbol} ${item.label}` : currency; }
