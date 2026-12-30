export type DemoCopy = {
  title: string;
  subtitle: string;
  expertTitle: string;
  expertSubtitle: string;
  kickerDemo: string;
  kickerExpert: string;
  followUp: string;
  received: string;
  contactDetails: string;
  close: string;
  successTitle: string;
  successBody: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  product: string;
  selectProduct: string;
  serviceLines: string;
  voiceAgents: string;
  applications: string;
  message: string;
  sending: string;
  sendError: string;
  phoneError: string;
  fax: string;
  services: { slug: string; name: string }[];
};

const en: DemoCopy = {
  title: "Request a demo",
  subtitle: "Tell us about your operation. We'll follow up with the right product specialist.",
  expertTitle: "Talk to an expert",
  expertSubtitle: "Share a little context and we'll connect you with a specialist by email.",
  kickerDemo: "Book a Demo",
  kickerExpert: "Talk to an expert",
  followUp: "Share your details and a specialist will follow up by email.",
  received: "Request received",
  contactDetails: "Contact details",
  close: "Close",
  successTitle: "Request received",
  successBody: "Thank you. A specialist will contact you shortly.",
  name: "Name",
  company: "Company",
  email: "Work email",
  phone: "Phone",
  product: "Product",
  selectProduct: "Select a product",
  serviceLines: "Service lines",
  voiceAgents: "AI Voice Agents",
  applications: "Applications",
  message: "Message",
  sending: "Sending…",
  sendError: "Unable to send your request. Please try email.",
  phoneError: "Please enter a phone number.",
  fax: "Fax",
  services: [
    { slug: "software-services", name: "Software Services" },
    { slug: "ai-integration-automation", name: "AI Applications, Integration & Automation" },
    { slug: "hardware-procurement", name: "Hardware Procurement" },
    { slug: "digital-maturity-assessment", name: "Package 1: Digital Maturity Assessment" },
    { slug: "ai-for-customer-service", name: "Package 2: AI for Customer Service" },
    { slug: "digital-transformation-ai-partner", name: "Package 3: Digital Transformation and AI Partner" },
  ],
};

const ar: DemoCopy = {
  title: "اطلب عرضًا توضيحيًا",
  subtitle: "أخبرنا عن عملياتك. سنتابع مع المختص المناسب للمنتج.",
  expertTitle: "تحدّث إلى خبير",
  expertSubtitle: "شارك سياقًا قصيرًا وسنوصلك بمختص عبر البريد.",
  kickerDemo: "احجز عرضًا توضيحيًا",
  kickerExpert: "تحدّث إلى خبير",
  followUp: "شارك بياناتك وسيتواصل معك مختص عبر البريد.",
  received: "تم استلام الطلب",
  contactDetails: "بيانات التواصل",
  close: "إغلاق",
  successTitle: "تم استلام الطلب",
  successBody: "شكرًا لك. سيتواصل معك مختص قريبًا.",
  name: "الاسم",
  company: "الشركة",
  email: "البريد الإلكتروني للعمل",
  phone: "الهاتف",
  product: "المنتج",
  selectProduct: "اختر منتجًا",
  serviceLines: "خطوط الخدمات",
  voiceAgents: "وكلاء الصوت بالذكاء الاصطناعي",
  applications: "التطبيقات",
  message: "الرسالة",
  sending: "جارٍ الإرسال…",
  sendError: "تعذّر إرسال طلبك. جرّب البريد الإلكتروني.",
  phoneError: "أدخل رقم هاتف.",
  fax: "فاكس",
  services: [
    { slug: "software-services", name: "خدمات البرمجيات" },
    { slug: "ai-integration-automation", name: "تطبيقات الذكاء الاصطناعي والتكامل والأتمتة" },
    { slug: "hardware-procurement", name: "توريد الأجهزة" },
    { slug: "digital-maturity-assessment", name: "الباقة 1: تقييم النضج الرقمي" },
    { slug: "ai-for-customer-service", name: "الباقة 2: الذكاء الاصطناعي لخدمة العملاء" },
    { slug: "digital-transformation-ai-partner", name: "الباقة 3: شريك التحول الرقمي والذكاء الاصطناعي" },
  ],
};

export const demoCopy = { en, ar };
