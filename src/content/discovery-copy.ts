/** Discovery questionnaire UI. Stored answers stay in English; labels follow the site language. */

export type DiscoveryCopy = {
  title: string;
  saving: string;
  recommended: string;
  sections: string;
  steps: { key: string; label: string }[];
  stepOf: string;
  close: string;
  back: string;
  continue: string;
  submit: string;
  sending: string;
  thanks: string;
  thanksBody: string;
  detailsTitle: string;
  detailsHint: string;
  company: string;
  name: string;
  role: string;
  email: string;
  phone: string;
  date: string;
  companyTitle: string;
  a1: string;
  a1Hint: string;
  a2: string;
  a3: string;
  a3Hint: string;
  callsTitle: string;
  b1: string;
  b2: string;
  b3: string;
  b4: string;
  b5: string;
  hoursDetail: string;
  b6: string;
  purposes: string;
  b7: string;
  b7Hint: string;
  b8: string;
  b8Hint: string;
  sampleTitle: string;
  sampleHint: string;
  c1: string;
  c2: string;
  c2Hint: string;
  agentsTitle: string;
  d1: string;
  d1Hint: string;
  d2: string;
  d2Hint: string;
  d3: string;
  otherDetails: string;
  d4: string;
  d4Hint: string;
  d5: string;
  d5Hint: string;
  knowledgeTitle: string;
  knowledgeHint: string;
  e1: string;
  e2: string;
  e3: string;
  e3Hint: string;
  e4: string;
  e5: string;
  systemsTitle: string;
  f1: string;
  provider: string;
  providerPlaceholder: string;
  numbers: string;
  ivr: string;
  f2: string;
  f2Hint: string;
  f3: string;
  f4: string;
  complianceTitle: string;
  g1: string;
  wording: string;
  g2: string;
  g2Hint: string;
  g3: string;
  g3Hint: string;
  g4: string;
  goalsTitle: string;
  h1: string;
  anotherGoal: string;
  h2: string;
  h2Hint: string;
  resolved: string;
  wait: string;
  csat: string;
  cost: string;
  notSureFine: string;
  h3: string;
  voice: string;
  tone: string;
  agentName: string;
  greeting: string;
  h4: string;
  decisionMaker: string;
  dayContact: string;
  h5: string;
  h5Hint: string;
  upload: string;
  shareLink: string;
  selected: string;
  shortName: string;
  shortRole: string;
  shortEmail: string;
  shortPhone: string;
  hours: { value: string; label: string }[];
  directions: { value: string; label: string }[];
  purposeOptions: { value: string; label: string }[];
  verify: { value: string; label: string }[];
  yesNo: { value: string; label: string }[];
  voices: { value: string; label: string }[];
  tones: { value: string; label: string }[];
  goals: { value: string; label: string }[];
  errors: Record<string, string>;
};

const en: DiscoveryCopy = {
  title: "AI Call Center Discovery",
  saving: "Projected saving a year",
  recommended: "Recommended:",
  sections: "Sections",
  steps: [
    { key: "1", label: "Your details" },
    { key: "A", label: "Company" },
    { key: "B", label: "Calls and volume" },
    { key: "C", label: "Sample calls" },
    { key: "D", label: "How your agents work" },
    { key: "E", label: "Knowledge base" },
    { key: "F", label: "Systems and integrations" },
    { key: "G", label: "Compliance and data" },
    { key: "H", label: "Goals and project" },
  ],
  stepOf: "Step {step} of {total}",
  close: "Close",
  back: "Back",
  continue: "Continue",
  submit: "Submit questionnaire",
  sending: "Sending…",
  thanks: "Thank you",
  thanksBody: "Your answers have been sent to the ZillionXAI sales team. We will be in touch.",
  detailsTitle: "Your details",
  detailsHint: "Short answers are fine. If you are unsure, write \"Not sure\" and we will go through it together.",
  company: "Company name",
  name: "Your name",
  role: "Your role",
  email: "Work email",
  phone: "Phone",
  date: "Date",
  companyTitle: "Company",
  a1: "A1. Company profile",
  a1Hint: "What you do, the industry you are in, the regions you serve, and the size of your customer base.",
  a2: "A2. Company website URL",
  a3: "A3. Products or services customers call about",
  a3Hint: "A short list is enough; detailed material goes in section E.",
  callsTitle: "Calls and volume",
  b1: "B1. Average number of calls per day",
  b2: "B2. Maximum concurrent calls (most in progress at once)",
  b3: "B3. Average call duration",
  b4: "B4. Peak hours and peak days or seasons",
  b5: "B5. Working hours",
  hoursDetail: "If fixed, give the hours and time zone",
  b6: "B6. Inbound, outbound, or both?",
  purposes: "If outbound, what for?",
  b7: "B7. Top 5–10 reasons customers call, with a rough share of each",
  b7Hint: "Example: order status 35%, billing 20%, complaints 15%",
  b8: "B8. Languages and accents your callers use",
  b8Hint: "Also tell us whether callers switch language within a call.",
  sampleTitle: "Sample calls",
  sampleHint: "These help us understand real conversations for discovery and the proof of concept. File names are included in the email. Share a link so the team can open the files.",
  c1: "C1. Sample call recordings",
  c2: "C2. If recordings cannot be shared, please write a few sample scenarios",
  c2Hint: "What the caller asks, what the agent says, and how the call ends.",
  agentsTitle: "How your agents work today",
  d1: "D1. What does a human agent do after receiving a call?",
  d1Hint: "For example: create a ticket (name the helpdesk tool), follow up, call or triage with other teams. Include every tool, touchpoint, closing and handover step.",
  d2: "D2. When is a call handed to a human or another team?",
  d2Hint: "The rules for escalation, which team receives it, and that team's working hours.",
  d3: "D3. How do agents verify the caller's identity?",
  otherDetails: "Other or details",
  d4: "D4. What must an agent never say or promise?",
  d4Hint: "For example: refunds, discounts, legal or medical advice, delivery dates.",
  d5: "D5. Anything else your agents should know as part of the day-to-day process",
  d5Hint: "Common exceptions, tips, known issues, seasonal changes.",
  knowledgeTitle: "Knowledge the agent will answer from",
  knowledgeHint: "Attach files or share links. File names are included in the email. Share a link so the team can open the files.",
  e1: "E1. Call center FAQ",
  e2: "E2. Product or service details and price list",
  e3: "E3. Policies",
  e3Hint: "Refund, cancellation, warranty, delivery, terms of service and similar.",
  e4: "E4. SOPs, scripts, manuals or training material for agents",
  e5: "E5. How often does this information change, and who keeps it up to date?",
  systemsTitle: "Systems and integrations",
  f1: "F1. Current telephony setup",
  provider: "Provider or platform",
  providerPlaceholder: "Exotel, Twilio, Avaya, in-house PBX/SIP",
  numbers: "Phone numbers in use",
  ivr: "Do you use an IVR menu?",
  f2: "F2. Do you have an in-house system, WhatsApp, CRM, or a third-party application connected to the call center process?",
  f2Hint: "Please name each one and what it is used for.",
  f3: "F3. Can we get API access or a test (sandbox) account for these systems?",
  f4: "F4. Technical / IT contact person",
  complianceTitle: "Compliance and data",
  g1: "G1. Do callers hear a recording or AI disclosure today?",
  wording: "What wording is used?",
  g2: "G2. Where must call data be stored?",
  g2Hint: "Country or region, and preference for cloud or on-premises hosting.",
  g3: "G3. Regulations or industry rules that apply",
  g3Hint: "For example DPDP (India), UAE PDPL, GDPR, RBI, IRDAI, healthcare rules, internal security policies.",
  g4: "G4. How long should recordings and transcripts be kept?",
  goalsTitle: "Goals and project",
  h1: "H1. What should the AI agent achieve?",
  anotherGoal: "Another goal",
  h2: "H2. Your current numbers for these goals",
  h2Hint: "So we can show the difference after go-live.",
  resolved: "Calls resolved without a human (%)",
  wait: "Average waiting time",
  csat: "Customer satisfaction score",
  cost: "Cost per call (AED)",
  notSureFine: "Not sure is fine",
  h3: "H3. Voice and persona",
  voice: "Voice",
  tone: "Tone",
  agentName: "Agent name",
  greeting: "Greeting line",
  h4: "H4. Decision maker and day-to-day contact for this project",
  decisionMaker: "Decision maker",
  dayContact: "Day-to-day contact",
  h5: "H5. Expected timeline",
  h5Hint: "Proof of concept, pilot, and go-live dates.",
  upload: "Upload files",
  shareLink: "Or share a link",
  selected: "Selected:",
  shortName: "Name",
  shortRole: "Role",
  shortEmail: "Email",
  shortPhone: "Phone",
  hours: [
    { value: "24x7", label: "24x7" },
    { value: "Fixed hours", label: "Fixed hours" },
    { value: "Not sure", label: "Not sure" },
  ],
  directions: [
    { value: "Inbound", label: "Inbound" },
    { value: "Outbound", label: "Outbound" },
    { value: "Both", label: "Both" },
  ],
  purposeOptions: [
    { value: "Reminders", label: "Reminders" },
    { value: "Collections", label: "Collections" },
    { value: "Feedback", label: "Feedback" },
    { value: "Sales", label: "Sales" },
    { value: "Other", label: "Other" },
  ],
  verify: [
    { value: "OTP", label: "OTP" },
    { value: "Account number", label: "Account number" },
    { value: "Date of birth", label: "Date of birth" },
    { value: "Registered mobile number", label: "Registered mobile number" },
    { value: "None", label: "None" },
  ],
  yesNo: [
    { value: "Yes", label: "Yes" },
    { value: "No", label: "No" },
    { value: "Not sure", label: "Not sure" },
  ],
  voices: [
    { value: "Female", label: "Female" },
    { value: "Male", label: "Male" },
  ],
  tones: [
    { value: "Formal", label: "Formal" },
    { value: "Friendly", label: "Friendly" },
  ],
  goals: [
    { value: "More calls resolved without a human", label: "More calls resolved without a human" },
    { value: "Shorter waiting time", label: "Shorter waiting time" },
    { value: "Higher customer satisfaction", label: "Higher customer satisfaction" },
    { value: "Lower cost per call", label: "Lower cost per call" },
  ],
  errors: {
    company: "Please enter the company name.",
    name: "Please enter your name.",
    role: "Please enter your role.",
    email: "Please enter a valid work email.",
    phone: "Please enter a phone number.",
    date: "Please enter the date.",
    a1: "Please answer A1. If you're unsure, write Not sure.",
    a2: "Enter the website, or type Not sure.",
    a3: "Please answer A3. If you're unsure, write Not sure.",
    b1: "Please answer B1. If you're unsure, write Not sure.",
    b2: "Please answer B2. If you're unsure, write Not sure.",
    b3: "Please answer B3. If you're unsure, write Not sure.",
    b4: "Please answer B4. If you're unsure, write Not sure.",
    hours: "Choose the working hours.",
    hoursDetail: "Enter the fixed hours and time zone, or type Not sure.",
    direction: "Choose inbound, outbound, or both.",
    purposes: "Choose what outbound calls are for.",
    b7: "Please answer B7. If you're unsure, write Not sure.",
    b8: "Please answer B8. If you're unsure, write Not sure.",
    link: "Enter a link starting with https://, or type Not sure.",
    share: "Add a file or a link. If you cannot share either, type Not sure.",
    c2: "Please answer C2. If you're unsure, write Not sure.",
    d1: "Please answer D1. If you're unsure, write Not sure.",
    d2: "Please answer D2. If you're unsure, write Not sure.",
    verify: "Choose how agents verify the caller, or describe it.",
    d4: "Please answer D4. If you're unsure, write Not sure.",
    d5: "Please answer D5. If you're unsure, write Not sure.",
    e5: "Please answer E5. If you're unsure, write Not sure.",
    provider: "Name the telephony provider, or type Not sure.",
    numbers: "Enter the phone numbers, or type Not sure.",
    ivr: "Choose whether you use an IVR menu.",
    f2: "Please answer F2. If you're unsure, write Not sure.",
    api: "Choose whether API or sandbox access is available.",
    f4Name: "Enter the technical contact's name, or type Not sure.",
    f4Role: "Enter the technical contact's role, or type Not sure.",
    f4Email: "Enter the technical contact's email, or type Not sure.",
    f4Phone: "Enter the technical contact's phone, or type Not sure.",
    disclosure: "Choose whether callers hear a disclosure today.",
    g2: "Please answer G2. If you're unsure, write Not sure.",
    g3: "Please answer G3. If you're unsure, write Not sure.",
    g4: "Please answer G4. If you're unsure, write Not sure.",
    goals: "Choose a goal, or write another one.",
    h2Resolved: "Enter the current resolved-without-a-human figure, or Not sure.",
    h2Wait: "Enter the average waiting time, or Not sure.",
    h2Csat: "Enter the customer satisfaction score, or Not sure.",
    h2Cost: "Enter the cost per call, or Not sure.",
    voice: "Choose a voice.",
    tone: "Choose a tone.",
    agentName: "Enter the agent name, or type Not sure.",
    greeting: "Enter the greeting line, or type Not sure.",
    dmName: "Enter the decision maker's name, or type Not sure.",
    dmRole: "Enter the decision maker's role, or type Not sure.",
    dmEmail: "Enter the decision maker's email, or type Not sure.",
    dmPhone: "Enter the decision maker's phone, or type Not sure.",
    dayName: "Enter the day-to-day contact's name, or type Not sure.",
    dayRole: "Enter the day-to-day contact's role, or type Not sure.",
    dayEmail: "Enter the day-to-day contact's email, or type Not sure.",
    dayPhone: "Enter the day-to-day contact's phone, or type Not sure.",
    h5: "Please answer H5. If you're unsure, write Not sure.",
    shorten: "Please shorten a few answers and submit again.",
    send: "Unable to send your questionnaire right now. Please try again in a moment.",
  },
};

const ar: DiscoveryCopy = {
  title: "استكشاف مركز الاتصال بالذكاء الاصطناعي",
  saving: "التوفير المتوقع في السنة",
  recommended: "الموصى به:",
  sections: "الأقسام",
  steps: [
    { key: "1", label: "بياناتك" },
    { key: "A", label: "الشركة" },
    { key: "B", label: "المكالمات والحجم" },
    { key: "C", label: "مكالمات نموذجية" },
    { key: "D", label: "كيف يعمل وكلاؤك" },
    { key: "E", label: "قاعدة المعرفة" },
    { key: "F", label: "الأنظمة والتكاملات" },
    { key: "G", label: "الامتثال والبيانات" },
    { key: "H", label: "الأهداف والمشروع" },
  ],
  stepOf: "الخطوة {step} من {total}",
  close: "إغلاق",
  back: "رجوع",
  continue: "متابعة",
  submit: "إرسال الاستبيان",
  sending: "جارٍ الإرسال…",
  thanks: "شكرًا لك",
  thanksBody: "أُرسلت إجاباتك إلى فريق مبيعات ZillionXAI. سنتواصل معك.",
  detailsTitle: "بياناتك",
  detailsHint: "الإجابات القصيرة كافية. إذا لم تكن متأكدًا، اكتب \"غير متأكد\" وسنراجع الأمر معًا.",
  company: "اسم الشركة",
  name: "اسمك",
  role: "دورك",
  email: "البريد الإلكتروني للعمل",
  phone: "الهاتف",
  date: "التاريخ",
  companyTitle: "الشركة",
  a1: "A1. ملف الشركة",
  a1Hint: "ماذا تفعلون، والقطاع، والمناطق التي تخدمونها، وحجم قاعدة العملاء.",
  a2: "A2. رابط موقع الشركة",
  a3: "A3. المنتجات أو الخدمات التي يتصل العملاء بشأنها",
  a3Hint: "قائمة قصيرة كافية؛ المواد التفصيلية تذهب إلى القسم E.",
  callsTitle: "المكالمات والحجم",
  b1: "B1. متوسط عدد المكالمات في اليوم",
  b2: "B2. أقصى عدد مكالمات متزامنة (الأكثر قيد التنفيذ في آن واحد)",
  b3: "B3. متوسط مدة المكالمة",
  b4: "B4. ساعات الذروة وأيام أو مواسم الذروة",
  b5: "B5. ساعات العمل",
  hoursDetail: "إذا كانت ثابتة، اذكر الساعات والمنطقة الزمنية",
  b6: "B6. واردة أم صادرة أم كلاهما؟",
  purposes: "إذا كانت صادرة، فلأي غرض؟",
  b7: "B7. أهم 5–10 أسباب لاتصال العملاء، مع حصة تقريبية لكل سبب",
  b7Hint: "مثال: حالة الطلب 35%، الفوترة 20%، الشكاوى 15%",
  b8: "B8. اللغات واللهجات التي يستخدمها المتصلون",
  b8Hint: "أخبرنا أيضًا إن كان المتصلون يغيّرون اللغة داخل المكالمة.",
  sampleTitle: "مكالمات نموذجية",
  sampleHint: "تساعدنا على فهم المحادثات الحقيقية للاستكشاف وإثبات المفهوم. تُدرج أسماء الملفات في البريد. شارك رابطًا ليتمكن الفريق من فتح الملفات.",
  c1: "C1. تسجيلات مكالمات نموذجية",
  c2: "C2. إذا تعذّر مشاركة التسجيلات، اكتب بضعة سيناريوهات نموذجية",
  c2Hint: "ماذا يسأل المتصل، وماذا يقول الوكيل، وكيف تنتهي المكالمة.",
  agentsTitle: "كيف يعمل وكلاؤك اليوم",
  d1: "D1. ماذا يفعل الوكيل البشري بعد استلام المكالمة؟",
  d1Hint: "مثلًا: إنشاء تذكرة (اذكر أداة مكتب المساعدة)، أو المتابعة، أو الاتصال، أو الفرز مع فرق أخرى. أدرج كل أداة ونقطة تواصل وخطوة إغلاق وتسليم.",
  d2: "D2. متى تُسلَّم المكالمة إلى شخص أو فريق آخر؟",
  d2Hint: "قواعد التصعيد، والفريق الذي يستلمها، وساعات عمل ذلك الفريق.",
  d3: "D3. كيف يتحقق الوكلاء من هوية المتصل؟",
  otherDetails: "أخرى أو تفاصيل",
  d4: "D4. ما الذي يجب ألا يقوله الوكيل أو يعد به أبدًا؟",
  d4Hint: "مثلًا: الاسترداد، والخصومات، والمشورة القانونية أو الطبية، ومواعيد التسليم.",
  d5: "D5. أي شيء آخر يجب أن يعرفه وكلاؤك ضمن العمل اليومي",
  d5Hint: "الاستثناءات الشائعة والنصائح والمشكلات المعروفة والتغيرات الموسمية.",
  knowledgeTitle: "المعرفة التي سيجيب منها الوكيل",
  knowledgeHint: "أرفق ملفات أو شارك روابط. تُدرج أسماء الملفات في البريد. شارك رابطًا ليتمكن الفريق من فتح الملفات.",
  e1: "E1. الأسئلة الشائعة لمركز الاتصال",
  e2: "E2. تفاصيل المنتج أو الخدمة وقائمة الأسعار",
  e3: "E3. السياسات",
  e3Hint: "الاسترداد والإلغاء والضمان والتسليم وشروط الخدمة وما شابه.",
  e4: "E4. إجراءات التشغيل والنصوص والأدلة أو مواد تدريب الوكلاء",
  e5: "E5. كم مرة تتغير هذه المعلومات، ومن يبقيها محدّثة؟",
  systemsTitle: "الأنظمة والتكاملات",
  f1: "F1. إعداد الاتصالات الحالي",
  provider: "المزوّد أو المنصة",
  providerPlaceholder: "Exotel أو Twilio أو Avaya أو PBX/SIP داخلي",
  numbers: "أرقام الهاتف المستخدمة",
  ivr: "هل تستخدمون قائمة IVR؟",
  f2: "F2. هل لديكم نظام داخلي أو واتساب أو CRM أو تطبيق طرف ثالث مرتبط بعملية مركز الاتصال؟",
  f2Hint: "اذكر كل نظام وما يُستخدم له.",
  f3: "F3. هل يمكننا الحصول على وصول API أو حساب تجريبي (sandbox) لهذه الأنظمة؟",
  f4: "F4. جهة الاتصال التقنية / تقنية المعلومات",
  complianceTitle: "الامتثال والبيانات",
  g1: "G1. هل يسمع المتصلون اليوم إفصاحًا عن التسجيل أو الذكاء الاصطناعي؟",
  wording: "ما الصياغة المستخدمة؟",
  g2: "G2. أين يجب تخزين بيانات المكالمات؟",
  g2Hint: "الدولة أو المنطقة، وتفضيل الاستضافة السحابية أو داخل الموقع.",
  g3: "G3. اللوائح أو قواعد القطاع المنطبقة",
  g3Hint: "مثل DPDP (الهند) وUAE PDPL وGDPR وRBI وIRDAI وقواعد الرعاية الصحية وسياسات الأمن الداخلية.",
  g4: "G4. كم يجب الاحتفاظ بالتسجيلات والنصوص؟",
  goalsTitle: "الأهداف والمشروع",
  h1: "H1. ماذا يجب أن يحقق وكيل الذكاء الاصطناعي؟",
  anotherGoal: "هدف آخر",
  h2: "H2. أرقامكم الحالية لهذه الأهداف",
  h2Hint: "حتى نُظهر الفرق بعد الإطلاق.",
  resolved: "المكالمات المحلولة دون تدخل بشري (%)",
  wait: "متوسط وقت الانتظار",
  csat: "درجة رضا العملاء",
  cost: "تكلفة المكالمة (درهم)",
  notSureFine: "غير متأكد مقبول",
  h3: "H3. الصوت والشخصية",
  voice: "الصوت",
  tone: "النبرة",
  agentName: "اسم الوكيل",
  greeting: "جملة التحية",
  h4: "H4. صاحب القرار وجهة الاتصال اليومية لهذا المشروع",
  decisionMaker: "صاحب القرار",
  dayContact: "جهة الاتصال اليومية",
  h5: "H5. الجدول الزمني المتوقع",
  h5Hint: "تواريخ إثبات المفهوم والتجربة والإطلاق.",
  upload: "رفع ملفات",
  shareLink: "أو شارك رابطًا",
  selected: "المحدد:",
  shortName: "الاسم",
  shortRole: "الدور",
  shortEmail: "البريد",
  shortPhone: "الهاتف",
  hours: [
    { value: "24x7", label: "على مدار الساعة" },
    { value: "Fixed hours", label: "ساعات ثابتة" },
    { value: "Not sure", label: "غير متأكد" },
  ],
  directions: [
    { value: "Inbound", label: "واردة" },
    { value: "Outbound", label: "صادرة" },
    { value: "Both", label: "كلاهما" },
  ],
  purposeOptions: [
    { value: "Reminders", label: "تذكير" },
    { value: "Collections", label: "تحصيل" },
    { value: "Feedback", label: "ملاحظات" },
    { value: "Sales", label: "مبيعات" },
    { value: "Other", label: "أخرى" },
  ],
  verify: [
    { value: "OTP", label: "رمز لمرة واحدة" },
    { value: "Account number", label: "رقم الحساب" },
    { value: "Date of birth", label: "تاريخ الميلاد" },
    { value: "Registered mobile number", label: "رقم الجوال المسجّل" },
    { value: "None", label: "لا يوجد" },
  ],
  yesNo: [
    { value: "Yes", label: "نعم" },
    { value: "No", label: "لا" },
    { value: "Not sure", label: "غير متأكد" },
  ],
  voices: [
    { value: "Female", label: "أنثى" },
    { value: "Male", label: "ذكر" },
  ],
  tones: [
    { value: "Formal", label: "رسمية" },
    { value: "Friendly", label: "ودودة" },
  ],
  goals: [
    { value: "More calls resolved without a human", label: "مزيد من المكالمات تُحل دون تدخل بشري" },
    { value: "Shorter waiting time", label: "وقت انتظار أقصر" },
    { value: "Higher customer satisfaction", label: "رضا أعلى للعملاء" },
    { value: "Lower cost per call", label: "تكلفة أقل لكل مكالمة" },
  ],
  errors: {
    company: "أدخل اسم الشركة.",
    name: "أدخل اسمك.",
    role: "أدخل دورك.",
    email: "أدخل بريد عمل صحيحًا.",
    phone: "أدخل رقم هاتف.",
    date: "أدخل التاريخ.",
    a1: "أجب عن A1. إذا لم تكن متأكدًا، اكتب غير متأكد.",
    a2: "أدخل الموقع، أو اكتب غير متأكد.",
    a3: "أجب عن A3. إذا لم تكن متأكدًا، اكتب غير متأكد.",
    b1: "أجب عن B1. إذا لم تكن متأكدًا، اكتب غير متأكد.",
    b2: "أجب عن B2. إذا لم تكن متأكدًا، اكتب غير متأكد.",
    b3: "أجب عن B3. إذا لم تكن متأكدًا، اكتب غير متأكد.",
    b4: "أجب عن B4. إذا لم تكن متأكدًا، اكتب غير متأكد.",
    hours: "اختر ساعات العمل.",
    hoursDetail: "أدخل الساعات الثابتة والمنطقة الزمنية، أو اكتب غير متأكد.",
    direction: "اختر واردة أو صادرة أو كلاهما.",
    purposes: "اختر الغرض من المكالمات الصادرة.",
    b7: "أجب عن B7. إذا لم تكن متأكدًا، اكتب غير متأكد.",
    b8: "أجب عن B8. إذا لم تكن متأكدًا، اكتب غير متأكد.",
    link: "أدخل رابطًا يبدأ بـ https://، أو اكتب غير متأكد.",
    share: "أضف ملفًا أو رابطًا. إذا تعذّر مشاركة أي منهما، اكتب غير متأكد.",
    c2: "أجب عن C2. إذا لم تكن متأكدًا، اكتب غير متأكد.",
    d1: "أجب عن D1. إذا لم تكن متأكدًا، اكتب غير متأكد.",
    d2: "أجب عن D2. إذا لم تكن متأكدًا، اكتب غير متأكد.",
    verify: "اختر كيف يتحقق الوكلاء من المتصل، أو صف الطريقة.",
    d4: "أجب عن D4. إذا لم تكن متأكدًا، اكتب غير متأكد.",
    d5: "أجب عن D5. إذا لم تكن متأكدًا، اكتب غير متأكد.",
    e5: "أجب عن E5. إذا لم تكن متأكدًا، اكتب غير متأكد.",
    provider: "اذكر مزوّد الاتصالات، أو اكتب غير متأكد.",
    numbers: "أدخل أرقام الهاتف، أو اكتب غير متأكد.",
    ivr: "اختر إن كنتم تستخدمون قائمة IVR.",
    f2: "أجب عن F2. إذا لم تكن متأكدًا، اكتب غير متأكد.",
    api: "اختر إن كان وصول API أو الحساب التجريبي متاحًا.",
    f4Name: "أدخل اسم جهة الاتصال التقنية، أو اكتب غير متأكد.",
    f4Role: "أدخل دور جهة الاتصال التقنية، أو اكتب غير متأكد.",
    f4Email: "أدخل بريد جهة الاتصال التقنية، أو اكتب غير متأكد.",
    f4Phone: "أدخل هاتف جهة الاتصال التقنية، أو اكتب غير متأكد.",
    disclosure: "اختر إن كان المتصلون يسمعون إفصاحًا اليوم.",
    g2: "أجب عن G2. إذا لم تكن متأكدًا، اكتب غير متأكد.",
    g3: "أجب عن G3. إذا لم تكن متأكدًا، اكتب غير متأكد.",
    g4: "أجب عن G4. إذا لم تكن متأكدًا، اكتب غير متأكد.",
    goals: "اختر هدفًا، أو اكتب هدفًا آخر.",
    h2Resolved: "أدخل نسبة المكالمات المحلولة دون تدخل بشري، أو غير متأكد.",
    h2Wait: "أدخل متوسط وقت الانتظار، أو غير متأكد.",
    h2Csat: "أدخل درجة رضا العملاء، أو غير متأكد.",
    h2Cost: "أدخل تكلفة المكالمة، أو غير متأكد.",
    voice: "اختر صوتًا.",
    tone: "اختر نبرة.",
    agentName: "أدخل اسم الوكيل، أو اكتب غير متأكد.",
    greeting: "أدخل جملة التحية، أو اكتب غير متأكد.",
    dmName: "أدخل اسم صاحب القرار، أو اكتب غير متأكد.",
    dmRole: "أدخل دور صاحب القرار، أو اكتب غير متأكد.",
    dmEmail: "أدخل بريد صاحب القرار، أو اكتب غير متأكد.",
    dmPhone: "أدخل هاتف صاحب القرار، أو اكتب غير متأكد.",
    dayName: "أدخل اسم جهة الاتصال اليومية، أو اكتب غير متأكد.",
    dayRole: "أدخل دور جهة الاتصال اليومية، أو اكتب غير متأكد.",
    dayEmail: "أدخل بريد جهة الاتصال اليومية، أو اكتب غير متأكد.",
    dayPhone: "أدخل هاتف جهة الاتصال اليومية، أو اكتب غير متأكد.",
    h5: "أجب عن H5. إذا لم تكن متأكدًا، اكتب غير متأكد.",
    shorten: "اختصر بعض الإجابات ثم أرسل مرة أخرى.",
    send: "تعذّر إرسال الاستبيان الآن. حاول مرة أخرى بعد لحظات.",
  },
};

export const discoveryCopy = { en, ar };
