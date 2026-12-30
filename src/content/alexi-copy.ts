/** Alexi home and pricing copy. English is the source; Arabic must match its shape. */

export type AlexiPlatform = {
  id: string;
  label: string;
  title: string;
  body: string;
  points: string[];
  rows?: [string, string, string][];
  meters?: [string, string][];
};

export type AlexiHomeCopy = {
  seoTitle: string;
  seoDescription: string;
  videoTitle: string;
  videoHeading: string;
  videoPlayer: string;
  playVideo: string;
  enlarge: string;
  shrink: string;
  enlargeVideo: string;
  exitEnlarged: string;
  productOverview: string;
  exploreFeatures: string;
  videoSidebar: { title: string; body: string; points: string[] };
  pill: string;
  heroPoints: string[];
  lead: string;
  heroCta: string;
  chips: string[];
  coverageTitle: string;
  coverageBody: string;
  inbound: { title: string; body: string; points: string[] };
  cards: { title: string; body: string }[];
  platformTitle: string;
  platformBody: string;
  platformTabs: string;
  sampleView: string;
  takeOver: string;
  platforms: AlexiPlatform[];
  howTitle: string;
  howBody: string;
  steps: { title: string; body: string }[];
  followTitle: string;
  followBody: string;
  followSupport: string;
  useCasesTitle: string;
  useCases: [string, string][];
  whyTitle: string;
  whyAccent: string;
  whyBody: string;
  why: { title: string; points: string[] }[];
  fromBrand: string;
  whyCardTitle: string;
  whyCardBody: string;
  seePricing: string;
  integrationsTitle: string;
  integrationsBody: string;
  bookDemo: string;
  integrations: string[];
  contactTitle: string;
  contactBody: string;
  form: {
    name: string;
    company: string;
    email: string;
    phone: string;
    intent: string;
    demo: string;
    expert: string;
    message: string;
    send: string;
    sending: string;
    fax: string;
  };
  errors: { details: string; phone: string; message: string; send: string };
  success: string;
};

export type AlexiPlanCopy = {
  name: string;
  best: string;
  mins: number;
  items: string[];
  fee: number;
  act: number;
  over: number;
};

export type AlexiPricingCopy = {
  seoTitle: string;
  seoDescription: string;
  pill: string;
  title: string;
  accent: string;
  intro: string;
  seeValue: string;
  plansLabel: string;
  recommended: string;
  minutesMonth: string;
  bestFor: string;
  includes: string;
  goLiveLabel: string;
  goLiveBody: string;
  supportBody: string;
  valueTitle: string;
  valueAccent: string;
  valueHead: string;
  valueBody: string;
  presetsLabel: string;
  presets: { label: string; calls: number; aht: number }[];
  operation: string;
  agents: string;
  salary: string;
  volume: string;
  callsMo: string;
  overhead: string;
  overheadInfo: string;
  overheadTip: string;
  reset: string;
  savings: string;
  perYear: string;
  noSaveTitle: string;
  noSaveBody: string;
  costReduction: string;
  live72: string;
  estimateNote: string;
  coverage: string;
  coverageValue: string;
  coverageNote: string;
  missed: string;
  perMonth: string;
  estimated: string;
  recommendedPlan: string;
  seePlan: string;
  discoveryCta: string;
  tailored: string;
  quoteVolume: string;
  plans: AlexiPlanCopy[];
};

const homeEn: AlexiHomeCopy = {
  seoTitle: "Alexi | AI Front Desk and Call Center",
  seoDescription: "Alexi's AI Call Center answers, qualifies, books and follows up on every call, around the clock, and hands off to your team when it matters.",
  videoTitle: "Alexi AI Call Center video",
  videoHeading: "Watch Alexi in Action",
  videoPlayer: "Video player",
  playVideo: "Play video",
  enlarge: "Enlarge",
  shrink: "Shrink",
  enlargeVideo: "Enlarge video",
  exitEnlarged: "Exit enlarged video",
  productOverview: "Product overview",
  exploreFeatures: "Explore features",
  videoSidebar: {
    title: "One AI Call Center. Every conversation covered.",
    body: "Replace missed calls, voicemail and hold queues with an AI Call Center that talks like your best team member and works every hour of the day.",
    points: ["Answers instantly, at any volume", "Outbound campaigns and smart routing", "Warm handoff with transcript and summary"],
  },
  pill: "AI FRONT DESK & CALL CENTER • POWERED BY ZILLIONXAI",
  heroPoints: ["Answers", "Understands", "Acts", "Follows Through"],
  lead: "Meet Alexi—Your AI front desk and AI call center. Answer inbound calls, follow up on leads, book appointments, qualify customers, and connect every conversation to your business systems. Available 24/7 and fluent in Arabic, English, and your preferred languages.",
  heroCta: "Book a Live Demo and Live Test",
  chips: ["Inbound calls", "Outbound campaigns", "Appointment booking", "Lead qualification", "Live human handoff"],
  coverageTitle: "One AI Call Center. Every conversation covered.",
  coverageBody: "Replace missed calls, voicemail and hold queues with an AI Call Center that talks like your best team member and works every hour of the day.",
  inbound: {
    title: "Inbound call handling",
    body: "Alexi answers on the first ring, understands why the person is calling, and resolves it or routes it. Questions, bookings, order status and after-hours coverage are handled without a queue.",
    points: ["Answers instantly, at any volume", "Remembers context within the call", "Never puts anyone on hold"],
  },
  cards: [
    { title: "Outbound campaigns", body: "Follow up new leads, confirm appointments, chase renewals and collect feedback, all in a natural voice and on your schedule." },
    { title: "Smart routing", body: "Send each caller to the right team, using intent, urgency and the customer's history." },
    { title: "Warm human handoff", body: "When it's time for a person, your agent gets a summary and the transcript before they say hello." },
    { title: "Multilingual by default", body: "Serve callers in their own language, with the same knowledge and tone in each." },
    { title: "Call intelligence", body: "Transcripts, summaries, outcomes and sentiment for every call, ready to review or export." },
  ],
  platformTitle: "The full platform behind your AI Call Center",
  platformBody: "Everything you need to build, run and improve your calls, in one place.",
  platformTabs: "Platform features",
  sampleView: "Sample view",
  takeOver: "Take over",
  platforms: [
    {
      id: "kb",
      label: "Knowledge base",
      title: "Give Alexi your business knowledge",
      body: "Upload the documents your team already uses. Alexi answers from them, in your words, and only says what your material supports.",
      points: ["PDF, Word and text uploads", "Answers grounded in your policies", "Update once, live on the next call"],
      rows: [
        ["Service guide.pdf", "Indexed", "Ready"],
        ["Cancellation policy.docx", "Indexed", "Ready"],
        ["Opening hours.txt", "Indexed", "Ready"],
      ],
    },
    {
      id: "agent",
      label: "Agent builder",
      title: "Build a call agent in minutes",
      body: "Describe the job, set the tone and add escalation rules. Already have call scripts or recordings? Turn them into an agent instead of starting from scratch.",
      points: ["Goals, greeting and tone controls", "Import existing scripts", "Test calls before anything goes live"],
      rows: [
        ["Greeting", "Warm, brief", ""],
        ["Goal", "Book appointment", ""],
        ["Escalate when", "Caller asks for a person", ""],
      ],
    },
    {
      id: "voice",
      label: "Voice studio",
      title: "A voice that sounds like your brand",
      body: "Pick a natural voice, set the language and speaking pace, and keep every call consistent across teams and campaigns.",
      points: ["Natural, expressive voices", "Multiple languages", "One brand voice on every line"],
      rows: [
        ["Amira", "Arabic · calm", ""],
        ["Noah", "English · friendly", ""],
        ["Lucía", "Spanish · upbeat", ""],
      ],
    },
    {
      id: "camp",
      label: "Campaigns",
      title: "Run outbound calls at scale",
      body: "Upload a list, choose a script and schedule. Alexi calls, records the outcome and retries when nobody picks up.",
      points: ["Order and appointment confirmations", "Lead follow-up and reminders", "Retry and calling-hour rules"],
      meters: [
        ["Order confirmations", "78%"],
        ["Lead follow-up", "52%"],
        ["Renewal reminders", "34%"],
      ],
    },
    {
      id: "live",
      label: "Live monitoring",
      title: "Watch calls as they happen",
      body: "See active calls and transcripts in real time, then step in with one click when a conversation needs a person.",
      points: ["Real-time transcripts", "One-click takeover", "Warm transfer with a summary"],
      rows: [
        ["Booking · 01:12", "In progress", "Take over"],
        ["Support · 00:46", "In progress", "Take over"],
        ["Sales · 02:05", "Transferred", "Done"],
      ],
    },
    {
      id: "ana",
      label: "Analytics",
      title: "Know what every call achieved",
      body: "Every call gets a transcript, summary, outcome and sentiment. Spot patterns, fix gaps in your knowledge and prove the value.",
      points: ["Outcomes and call summaries", "Sentiment and topic trends", "Export to your reporting tools"],
      meters: [
        ["Resolved by Alexi", "70%"],
        ["Booked", "45%"],
        ["Handed to team", "18%"],
      ],
    },
  ],
  howTitle: "Live in three steps",
  howBody: "Our team sets up and tunes your AI Call Center with you, so you're taking real calls quickly.",
  steps: [
    { title: "Teach Alexi your business", body: "Share your services, policies, FAQs and call scripts. Alexi learns your tone and the answers your callers need." },
    { title: "Connect your tools", body: "Link your phone numbers, calendar and CRM so Alexi can book, look up and update records during the call." },
    { title: "Go live and improve", body: "Start with a pilot line, review real conversations, then scale to every call as your confidence grows." },
  ],
  followTitle: "Your business stays focused on customers. We take care of Alexi",
  followBody: "Go live in days, not months. Our three-step onboarding gets Alexi fully operational — then our managed services team handles monitoring, upgrades, compliance, and continuous support and improvement so you never have to worry.",
  followSupport: "24 hours a day, 7 days a week support based on priority level.",
  useCasesTitle: "Built for teams that live on the phone",
  useCases: [
    ["Healthcare and clinics", "Booking, reminders, rescheduling and after-hours triage handoff."],
    ["Real estate", "Qualify inquiries, schedule viewings and follow up on every lead."],
    ["Home services", "Capture jobs, dispatch requests and quote callbacks around the clock."],
    ["Retail and hospitality", "Reservations, order questions and store information without the queue."],
    ["Financial services", "Appointment setting, payment reminders and secure call routing."],
    ["Education", "Admissions questions, campus tours and enrollment follow-up."],
    ["Logistics", "Delivery status, rescheduling and driver-to-customer coordination."],
    ["Support desks", "Tier-one resolution, with complex cases passed on with full context."],
  ],
  whyTitle: "Why Alexi:",
  whyAccent: "Competitive Edge",
  whyBody: "An AI front desk and call center that covers the work a traditional desk drops after hours, and keeps your team in the conversation when a person is needed.",
  why: [
    {
      title: "ENTERPRISE-GRADE ARCHITECTURE & COMPLIANCE",
      points: [
        "Hosted in Azure UAE North, compliant with UAE PDPL, DIFC, and ADGM data residency requirements.",
        "Bring Your Own SIP or connect natively with e& and du—with enterprise-grade security, regional sovereignty, and no vendor lock-in.",
      ],
    },
    {
      title: "DEEP INTEGRATIONS & AUTOMATION",
      points: [
        "Connect your CRM, Helpdesk, Calendars, Slack, Zoho, Salesforce, and WhatsApp seamlessly. Automate logging, follow-ups, and updates—so every customer touchpoint is captured, without the manual work.",
      ],
    },
    {
      title: "INTELLIGENT OUTCOMES & KPI VISIBILITY",
      points: [
        "Qualify leads, book instantly, score sentiment, and sync every call to your business tools.",
        "Track performance with live KPI dashboards.",
        "Turn every conversation into measurable results.",
      ],
    },
  ],
  fromBrand: "From ZillionxAI",
  whyCardTitle: "Every conversation covered, then handed on with context.",
  whyCardBody: "Alexi is ZillionxAI's AI Front Desk and Call Center. It answers, qualifies, books and follows up, then passes the call to your team with the transcript already written.",
  seePricing: "See pricing and ROI",
  integrationsTitle: "Fits the stack you already run",
  integrationsBody: "Alexi connects to your phone system, calendar and CRM, so every call ends with the right record updated and nothing to re-key.",
  bookDemo: "Book a Demo",
  integrations: ["Phone and SIP lines", "Google Calendar", "Outlook", "Salesforce", "HubSpot", "Zoho", "Slack", "SMS and WhatsApp", "Webhooks and API"],
  contactTitle: "See the AI Call Center take a call",
  contactBody: "Book a demo and we'll show Alexi handling your real scenarios. Prefer to chat first? Choose Talk to Alexi and we'll be in touch.",
  form: {
    name: "Full name",
    company: "Company",
    email: "Work email",
    phone: "Phone",
    intent: "What would you like to do?",
    demo: "Book a Demo",
    expert: "Talk to Alexi",
    message: "Tell us about your call volume or goals",
    send: "Send request",
    sending: "Sending…",
    fax: "Fax",
  },
  errors: {
    details: "Please add your name, company and a valid work email.",
    phone: "Please add a phone number so the team can reach you.",
    message: "Please add a short note about your call volume or goals.",
    send: "Unable to send your request right now. Please try again in a moment.",
  },
  success: "Request received. A ZillionxAI specialist will contact you shortly.",
};

const homeAr: AlexiHomeCopy = {
  seoTitle: "أليكسي | مكتب الاستقبال ومركز الاتصال بالذكاء الاصطناعي",
  seoDescription: "يرد مركز اتصال Alexi بالذكاء الاصطناعي على كل مكالمة، ويؤهل ويحجز ويتابع على مدار الساعة، ثم يحوّل المكالمة إلى فريقك حين يلزم.",
  videoTitle: "فيديو مركز اتصال Alexi بالذكاء الاصطناعي",
  videoHeading: "شاهد Alexi أثناء العمل",
  videoPlayer: "مشغّل الفيديو",
  playVideo: "تشغيل الفيديو",
  enlarge: "تكبير",
  shrink: "تصغير",
  enlargeVideo: "تكبير الفيديو",
  exitEnlarged: "الخروج من الفيديو المكبّر",
  productOverview: "نظرة على المنتج",
  exploreFeatures: "استكشف الميزات",
  videoSidebar: {
    title: "مركز اتصال واحد بالذكاء الاصطناعي. كل محادثة مغطاة.",
    body: "استبدل المكالمات الفائتة والبريد الصوتي وطوابير الانتظار بمركز اتصال يتحدث كأفضل أفراد فريقك ويعمل في كل ساعة.",
    points: ["يرد فورًا بأي حجم", "حملات صادرة وتوجيه ذكي", "تسليم دافئ مع النص والملخص"],
  },
  pill: "مكتب الاستقبال ومركز الاتصال بالذكاء الاصطناعي • بدعم من ZILLIONXAI",
  heroPoints: ["يرد", "يفهم", "ينفّذ", "يتابع حتى النهاية"],
  lead: "تعرّف على Alexi—مكتب الاستقبال ومركز الاتصال بالذكاء الاصطناعي. يرد على المكالمات الواردة، ويتابع العملاء المحتملين، ويحجز المواعيد، ويؤهل العملاء، ويربط كل محادثة بأنظمة عملك. متاح على مدار الساعة ويتحدث العربية والإنجليزية واللغات التي تفضّلها.",
  heroCta: "احجز عرضًا مباشرًا وتجربة مباشرة",
  chips: ["مكالمات واردة", "حملات صادرة", "حجز المواعيد", "تأهيل العملاء المحتملين", "تسليم بشري مباشر"],
  coverageTitle: "مركز اتصال واحد بالذكاء الاصطناعي. كل محادثة مغطاة.",
  coverageBody: "استبدل المكالمات الفائتة والبريد الصوتي وطوابير الانتظار بمركز اتصال يتحدث كأفضل أفراد فريقك ويعمل في كل ساعة.",
  inbound: {
    title: "التعامل مع المكالمات الواردة",
    body: "يرد Alexi من الرنة الأولى، ويفهم سبب الاتصال، ثم يحل الطلب أو يوجّهه. الأسئلة والحجوزات وحالة الطلب والتغطية خارج الدوام تُدار بلا طابور.",
    points: ["إجابة فورية بأي حجم", "يتذكر السياق داخل المكالمة", "لا يضع أحدًا في الانتظار"],
  },
  cards: [
    { title: "الحملات الصادرة", body: "تابع العملاء المحتملين، وأكد المواعيد، وتابع التجديدات، واجمع الملاحظات، بصوت طبيعي ووفق جدولك." },
    { title: "توجيه ذكي", body: "أوصل كل متصل إلى الفريق المناسب حسب النية والاستعجال وتاريخ العميل." },
    { title: "تسليم بشري دافئ", body: "حين يحين دور الشخص، يحصل وكيلك على ملخص ونص المكالمة قبل أن يلقي التحية." },
    { title: "متعدد اللغات افتراضيًا", body: "اخدم المتصلين بلغتهم، بالمعرفة والنبرة نفسها في كل لغة." },
    { title: "ذكاء المكالمات", body: "نصوص وملخصات ونتائج وانطباع لكل مكالمة، جاهزة للمراجعة أو التصدير." },
  ],
  platformTitle: "المنصة الكاملة خلف مركز الاتصال",
  platformBody: "كل ما تحتاجه لبناء مكالماتك وتشغيلها وتحسينها في مكان واحد.",
  platformTabs: "ميزات المنصة",
  sampleView: "عرض نموذجي",
  takeOver: "تولَّ المكالمة",
  platforms: [
    {
      id: "kb",
      label: "قاعدة المعرفة",
      title: "امنح Alexi معرفة أعمالك",
      body: "ارفع المستندات التي يستخدمها فريقك. يجيب Alexi منها، بكلماتك، ولا يقول إلا ما تدعمه موادك.",
      points: ["رفع PDF وWord ونص", "إجابات مبنية على سياساتك", "حدّث مرة واحدة، ويظهر في المكالمة التالية"],
      rows: [
        ["دليل الخدمة.pdf", "مفهرس", "جاهز"],
        ["سياسة الإلغاء.docx", "مفهرس", "جاهز"],
        ["ساعات العمل.txt", "مفهرس", "جاهز"],
      ],
    },
    {
      id: "agent",
      label: "بناء الوكيل",
      title: "ابنِ وكيل مكالمات خلال دقائق",
      body: "صف المهمة، واضبط النبرة، وأضف قواعد التصعيد. لديك نصوص أو تسجيلات؟ حوّلها إلى وكيل بدل البدء من الصفر.",
      points: ["أهداف وتحية ونبرة", "استيراد النصوص الحالية", "مكالمات تجريبية قبل الإطلاق"],
      rows: [
        ["التحية", "دافئة وموجزة", ""],
        ["الهدف", "حجز موعد", ""],
        ["التصعيد", "حين يطلب المتصل شخصًا", ""],
      ],
    },
    {
      id: "voice",
      label: "استوديو الصوت",
      title: "صوت يشبه علامتك",
      body: "اختر صوتًا طبيعيًا، وحدد اللغة وسرعة الحديث، وحافظ على اتساق كل مكالمة عبر الفرق والحملات.",
      points: ["أصوات طبيعية معبّرة", "لغات متعددة", "صوت علامة واحد على كل خط"],
      rows: [
        ["Amira", "العربية · هادئ", ""],
        ["Noah", "الإنجليزية · ودود", ""],
        ["Lucía", "الإسبانية · حيوي", ""],
      ],
    },
    {
      id: "camp",
      label: "الحملات",
      title: "شغّل المكالمات الصادرة على نطاق واسع",
      body: "ارفع قائمة، واختر نصًا وجدولًا. يتصل Alexi، ويسجّل النتيجة، ويعيد المحاولة حين لا يرد أحد.",
      points: ["تأكيد الطلبات والمواعيد", "متابعة العملاء والتذكير", "قواعد إعادة المحاولة وساعات الاتصال"],
      meters: [
        ["تأكيد الطلبات", "78%"],
        ["متابعة العملاء المحتملين", "52%"],
        ["تذكير التجديد", "34%"],
      ],
    },
    {
      id: "live",
      label: "المراقبة المباشرة",
      title: "راقب المكالمات وهي تحدث",
      body: "شاهد المكالمات النشطة ونصوصها لحظة بلحظة، ثم تدخل بنقرة حين تحتاج المحادثة إلى شخص.",
      points: ["نصوص فورية", "استلام بنقرة واحدة", "تحويل دافئ مع ملخص"],
      rows: [
        ["حجز · 01:12", "جارية", "تولَّ المكالمة"],
        ["دعم · 00:46", "جارية", "تولَّ المكالمة"],
        ["مبيعات · 02:05", "تم التحويل", "تم"],
      ],
    },
    {
      id: "ana",
      label: "التحليلات",
      title: "اعرف ما حققته كل مكالمة",
      body: "لكل مكالمة نص وملخص ونتيجة وانطباع. لاحظ الأنماط، وسد فجوات المعرفة، وأثبت القيمة.",
      points: ["نتائج وملخصات", "اتجاهات الانطباع والموضوع", "تصدير إلى أدوات التقارير"],
      meters: [
        ["حلّها Alexi", "70%"],
        ["تم الحجز", "45%"],
        ["سُلّمت للفريق", "18%"],
      ],
    },
  ],
  howTitle: "تعمل خلال ثلاث خطوات",
  howBody: "يهيئ فريقنا مركز الاتصال معك ويضبطه، لتبدأ مكالمات حقيقية بسرعة.",
  steps: [
    { title: "علّم Alexi أعمالك", body: "شارك خدماتك وسياساتك والأسئلة الشائعة ونصوص المكالمات. يتعلم Alexi نبرتك والإجابات التي يحتاجها المتصلون." },
    { title: "اربط أدواتك", body: "اربط أرقام الهاتف والتقويم ونظام علاقات العملاء ليتمكن Alexi من الحجز والبحث وتحديث السجلات أثناء المكالمة." },
    { title: "انطلق وحسّن", body: "ابدأ بخط تجريبي، وراجع محادثات حقيقية، ثم توسّع إلى كل مكالمة مع نمو ثقتك." },
  ],
  followTitle: "عملك يبقى مركزًا على العملاء. نحن نتولى Alexi",
  followBody: "انطلق خلال أيام لا أشهر. يجهّز إعدادنا من ثلاث خطوات Alexi للعمل بالكامل — ثم يتولى فريق الخدمات المُدارة المراقبة والترقيات والامتثال والدعم والتحسين المستمر حتى لا تقلق.",
  followSupport: "دعم على مدار 24 ساعة يوميًا و7 أيام في الأسبوع حسب مستوى الأولوية.",
  useCasesTitle: "مصمم للفرق التي تعيش على الهاتف",
  useCases: [
    ["الرعاية الصحية والعيادات", "الحجز والتذكير وإعادة الجدولة وتسليم الفرز خارج الدوام."],
    ["العقارات", "تأهيل الاستفسارات وجدولة المعاينات ومتابعة كل عميل محتمل."],
    ["الخدمات المنزلية", "التقاط الأعمال وطلبات الإرسال ومعاودة الاتصال لعروض الأسعار على مدار الساعة."],
    ["التجزئة والضيافة", "الحجوزات وأسئلة الطلبات ومعلومات الفرع بلا طابور."],
    ["الخدمات المالية", "حجز المواعيد وتذكير المدفوعات وتوجيه آمن للمكالمات."],
    ["التعليم", "أسئلة القبول وجولات الحرم ومتابعة التسجيل."],
    ["الخدمات اللوجستية", "حالة التوصيل وإعادة الجدولة والتنسيق بين السائق والعميل."],
    ["مكاتب الدعم", "حل المستوى الأول، مع تمرير الحالات المعقدة والسياق الكامل."],
  ],
  whyTitle: "لماذا Alexi:",
  whyAccent: "الميزة التنافسية",
  whyBody: "مكتب استقبال ومركز اتصال بالذكاء الاصطناعي يغطي العمل الذي يسقطه المكتب التقليدي بعد الدوام، ويبقي فريقك في المحادثة حين يلزم شخص.",
  why: [
    {
      title: "بنية وامتثال بمستوى المؤسسات",
      points: [
        "مستضاف في Azure UAE North، ومتوافق مع متطلبات إقامة البيانات في قانون حماية البيانات الشخصية الإماراتي وDIFC وADGM.",
        "أحضر خط SIP الخاص بك أو اتصل مباشرة مع e& وdu—بأمان مؤسسي وسيادة إقليمية ودون احتكار للمورّد.",
      ],
    },
    {
      title: "تكاملات عميقة وأتمتة",
      points: [
        "اربط نظام علاقات العملاء ومكتب المساعدة والتقويمات وSlack وZoho وSalesforce وWhatsApp بسلاسة. أتمت التسجيل والمتابعة والتحديث—حتى تُلتقط كل نقطة تواصل مع العميل دون عمل يدوي.",
      ],
    },
    {
      title: "نتائج ذكية ورؤية لمؤشرات الأداء",
      points: [
        "أهّل العملاء المحتملين، واحجز فورًا، وقيّم الانطباع، وزامن كل مكالمة مع أدوات عملك.",
        "تابع الأداء عبر لوحات مؤشرات مباشرة.",
        "حوّل كل محادثة إلى نتائج قابلة للقياس.",
      ],
    },
  ],
  fromBrand: "من ZillionxAI",
  whyCardTitle: "كل محادثة مغطاة، ثم تُسلَّم مع السياق.",
  whyCardBody: "Alexi هو مكتب الاستقبال ومركز الاتصال بالذكاء الاصطناعي من ZillionxAI. يرد ويؤهل ويحجز ويتابع، ثم يمرر المكالمة إلى فريقك والنص مكتوب مسبقًا.",
  seePricing: "اطلع على التسعير والعائد",
  integrationsTitle: "يناسب المجموعة التي تعمل بها",
  integrationsBody: "يتصل Alexi بنظام الهاتف والتقويم ونظام علاقات العملاء، فتنتهي كل مكالمة والسجل الصحيح محدَّث بلا إعادة إدخال.",
  bookDemo: "احجز عرضًا توضيحيًا",
  integrations: ["خطوط الهاتف وSIP", "Google Calendar", "Outlook", "Salesforce", "HubSpot", "Zoho", "Slack", "SMS وWhatsApp", "Webhooks وAPI"],
  contactTitle: "شاهد مركز الاتصال يجري مكالمة",
  contactBody: "احجز عرضًا وسنريك Alexi يتعامل مع سيناريوهاتك الحقيقية. تفضّل الحديث أولًا؟ اختر تحدّث إلى Alexi وسنتواصل معك.",
  form: {
    name: "الاسم الكامل",
    company: "الشركة",
    email: "البريد الإلكتروني للعمل",
    phone: "الهاتف",
    intent: "ماذا تريد أن تفعل؟",
    demo: "احجز عرضًا توضيحيًا",
    expert: "تحدّث إلى Alexi",
    message: "أخبرنا عن حجم مكالماتك أو أهدافك",
    send: "أرسل الطلب",
    sending: "جارٍ الإرسال…",
    fax: "فاكس",
  },
  errors: {
    details: "أضف اسمك والشركة وبريد عمل صحيح.",
    phone: "أضف رقم هاتف ليتمكن الفريق من التواصل معك.",
    message: "أضف ملاحظة قصيرة عن حجم مكالماتك أو أهدافك.",
    send: "تعذّر إرسال طلبك الآن. حاول مرة أخرى بعد لحظات.",
  },
  success: "تم استلام الطلب. سيتواصل معك مختص من ZillionxAI قريبًا.",
};

const pricingEn: AlexiPricingCopy = {
  seoTitle: "Alexi Pricing and ROI",
  seoDescription: "Three Alexi plans for every business size, plus a calculator for the savings an AI Front Desk can unlock.",
  pill: "Alexi AI Call Center is live 24/7",
  title: "Flexible",
  accent: "Plan Tiers",
  intro: "Three plans built for every business size and industry — from growing SMEs to large enterprises scaling across the region.",
  seeValue: "See Your Value Unlocked",
  plansLabel: "Plans",
  recommended: "Your recommended fit",
  minutesMonth: "Call Minutes / Month",
  bestFor: "Best For",
  includes: "Includes",
  goLiveLabel: "Go-live and support",
  goLiveBody: "A customer goes live within 72 hours after ZillionxAI confirms in writing that everything on the readiness list has arrived.",
  supportBody: "24 hours a day, 7 days a week support – after Go-Live",
  valueTitle: "Value",
  valueAccent: "Unlocked",
  valueHead: "See the savings and measure the outcome Alexi can deliver for your business.",
  valueBody: "Customers see ROI from week one, and the curve only gets steeper as AI Front Desk fully augments your customer management and helps your business grow.",
  presetsLabel: "Industry presets",
  presets: [
    { label: "Healthcare & Clinics", calls: 6000, aht: 2 },
    { label: "Real Estate", calls: 5000, aht: 2.5 },
    { label: "Retail & Hospitality", calls: 10000, aht: 1.5 },
    { label: "Enterprise / Custom", calls: 20000, aht: 2 },
  ],
  operation: "Your call operation",
  agents: "Current Human Call Agents",
  salary: "Average Monthly Salary per Bilingual Agent",
  volume: "Monthly Inbound & Outbound Call Volume",
  callsMo: "calls/mo",
  overhead: "Include UAE Overhead Costs (+25%)",
  overheadInfo: "What UAE overhead costs include",
  overheadTip: "Includes UAE employment visas, medical insurance, Emirates ID, gratuity accrual, and office desk space (avg. AED 7,500–11,000/mo for 5 staff).",
  reset: "Reset to 5-Agent UAE Benchmark",
  savings: "Estimated Net Annual Savings",
  perYear: "/ year",
  noSaveTitle: "No direct cost saving at these inputs",
  noSaveBody: "Alexi can still add 24/7 coverage. Submit the discovery form and we’ll tailor an estimate.",
  costReduction: "Cost Reduction",
  live72: "Live within 72 hours",
  estimateNote: "An estimate based on your inputs, not a guarantee.",
  coverage: "Coverage Expansion",
  coverageValue: "3× Longer",
  coverageNote: "24/7 after-hours and weekend capture",
  missed: "Recovered Missed Calls",
  perMonth: "/ mo",
  estimated: "Estimated",
  recommendedPlan: "Recommended Plan",
  seePlan: "See this plan",
  discoveryCta: "Submit your discovery form to unlock a personalized walkthrough",
  tailored: "To be tailored",
  quoteVolume: "{agents} agents, {calls} calls a month",
  plans: [
    {
      name: "Business Essential",
      best: "SMEs, startups, and single-location businesses.",
      mins: 2000,
      items: ["24/7 inbound voice", "Arabic & English", "Basic RAG knowledge grounding", "Lead capture", "Calendar integration", "WhatsApp logging"],
      fee: 3000,
      act: 6000,
      over: 1.3,
    },
    {
      name: "Growth Operations",
      best: "Multi-location businesses, real estate, healthcare, and retail chains.",
      mins: 5000,
      items: ["Everything in Essential", "Outbound calling", "CRM sync (Salesforce/HubSpot/Zoho)", "Lead qualification", "Booking automation", "Warm human handoffs", "Call intelligence dashboards"],
      fee: 6000,
      act: 14000,
      over: 1.1,
    },
    {
      name: "Enterprise Scale",
      best: "Large enterprises, government-adjacent entities, and regional conglomerates.",
      mins: 15000,
      items: ["Everything in Growth", "Dedicated SLA", "Custom SIP/BYOS", "Sentiment scoring", "KPI dashboards", "CRM custom integrations", "Co-creation support"],
      fee: 15000,
      act: 25000,
      over: 0.9,
    },
  ],
};

const pricingAr: AlexiPricingCopy = {
  seoTitle: "تسعير Alexi والعائد",
  seoDescription: "ثلاث باقات من Alexi لكل حجم أعمال، مع حاسبة للتوفير الذي يمكن أن يفتحه مكتب الاستقبال بالذكاء الاصطناعي.",
  pill: "مركز اتصال Alexi بالذكاء الاصطناعي يعمل على مدار الساعة",
  title: "باقات",
  accent: "مرنة",
  intro: "ثلاث باقات لكل حجم أعمال وقطاع — من الشركات الصغيرة والمتوسطة النامية إلى المؤسسات الكبيرة التي تتوسع في المنطقة.",
  seeValue: "اطلع على القيمة التي ستفتحها",
  plansLabel: "الباقات",
  recommended: "الأنسب لك",
  minutesMonth: "دقائق المكالمات / الشهر",
  bestFor: "الأنسب لـ",
  includes: "يشمل",
  goLiveLabel: "الإطلاق والدعم",
  goLiveBody: "ينطلق العميل خلال 72 ساعة بعد أن تؤكد ZillionxAI كتابيًا وصول كل ما في قائمة الجاهزية.",
  supportBody: "دعم على مدار 24 ساعة يوميًا و7 أيام في الأسبوع – بعد الإطلاق",
  valueTitle: "القيمة",
  valueAccent: "المفتوحة",
  valueHead: "اطلع على التوفير وقِس النتيجة التي يمكن أن يحققها Alexi لعملك.",
  valueBody: "يرى العملاء العائد من الأسبوع الأول، ويزداد المنحنى حدة كلما عزز مكتب الاستقبال بالذكاء الاصطناعي إدارة العملاء وساعد عملك على النمو.",
  presetsLabel: "إعدادات القطاعات",
  presets: [
    { label: "الرعاية الصحية والعيادات", calls: 6000, aht: 2 },
    { label: "العقارات", calls: 5000, aht: 2.5 },
    { label: "التجزئة والضيافة", calls: 10000, aht: 1.5 },
    { label: "مؤسسات / مخصص", calls: 20000, aht: 2 },
  ],
  operation: "تشغيل مكالماتك",
  agents: "وكلاء المكالمات البشريون الحاليون",
  salary: "متوسط الراتب الشهري لكل وكيل ثنائي اللغة",
  volume: "حجم المكالمات الواردة والصادرة شهريًا",
  callsMo: "مكالمة/شهر",
  overhead: "تضمين التكاليف العامة في الإمارات (+25%)",
  overheadInfo: "ما تشمله التكاليف العامة في الإمارات",
  overheadTip: "تشمل تأشيرات العمل الإماراتية والتأمين الطبي والهوية الإماراتية واستحقاق مكافأة نهاية الخدمة ومساحة المكتب (بمتوسط 7,500–11,000 درهم شهريًا لخمسة موظفين).",
  reset: "إعادة الضبط إلى معيار 5 وكلاء في الإمارات",
  savings: "صافي التوفير السنوي التقديري",
  perYear: "/ سنة",
  noSaveTitle: "لا يوجد توفير مباشر في التكلفة بهذه المدخلات",
  noSaveBody: "يمكن لـ Alexi مع ذلك إضافة تغطية على مدار الساعة. أرسل نموذج الاستكشاف وسنخصص تقديرًا.",
  costReduction: "خفض التكلفة",
  live72: "يعمل خلال 72 ساعة",
  estimateNote: "تقدير مبني على مدخلاتك، وليس ضمانًا.",
  coverage: "توسيع التغطية",
  coverageValue: "أطول بثلاث مرات",
  coverageNote: "التقاط المكالمات خارج الدوام وفي عطلة نهاية الأسبوع على مدار الساعة",
  missed: "المكالمات الفائتة المستعادة",
  perMonth: "/ شهر",
  estimated: "تقديري",
  recommendedPlan: "الباقة الموصى بها",
  seePlan: "عرض هذه الباقة",
  discoveryCta: "أرسل نموذج الاستكشاف لفتح جولة مخصصة",
  tailored: "يُخصَّص لاحقًا",
  quoteVolume: "{agents} وكلاء، {calls} مكالمة في الشهر",
  plans: [
    {
      name: "الأعمال الأساسية",
      best: "الشركات الصغيرة والمتوسطة والناشئة والأعمال ذات الموقع الواحد.",
      mins: 2000,
      items: ["صوت وارد على مدار الساعة", "العربية والإنجليزية", "تأسيس معرفي أساسي بالاسترجاع", "التقاط العملاء المحتملين", "تكامل التقويم", "تسجيل واتساب"],
      fee: 3000,
      act: 6000,
      over: 1.3,
    },
    {
      name: "عمليات النمو",
      best: "الأعمال متعددة المواقع والعقارات والرعاية الصحية وسلاسل التجزئة.",
      mins: 5000,
      items: ["كل ما في الأساسية", "مكالمات صادرة", "مزامنة CRM (Salesforce/HubSpot/Zoho)", "تأهيل العملاء المحتملين", "أتمتة الحجز", "تسليم بشري دافئ", "لوحات ذكاء المكالمات"],
      fee: 6000,
      act: 14000,
      over: 1.1,
    },
    {
      name: "نطاق المؤسسات",
      best: "المؤسسات الكبيرة والجهات القريبة من الحكومة والمجموعات الإقليمية.",
      mins: 15000,
      items: ["كل ما في النمو", "اتفاقية مستوى خدمة مخصصة", "SIP/BYOS مخصص", "تقييم الانطباع", "لوحات مؤشرات الأداء", "تكاملات CRM مخصصة", "دعم الإنشاء المشترك"],
      fee: 15000,
      act: 25000,
      over: 0.9,
    },
  ],
};

export const alexiHome = { en: homeEn, ar: homeAr };
export const alexiPricing = { en: pricingEn, ar: pricingAr };
