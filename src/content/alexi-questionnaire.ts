export type DiscoveryQuestion = {
  id: string;
  title: string;
  help?: string;
};

export type DiscoverySection = {
  id: string;
  title: string;
  intro?: string;
  questions: DiscoveryQuestion[];
};

export const discoverySections: DiscoverySection[] = [
  {
    id: "A",
    title: "A. Company",
    questions: [
      {
        id: "A1",
        title: "Company profile",
        help: "What you do, the industry you are in, the regions you serve, and the size of your customer base.",
      },
      { id: "A2", title: "Company website URL" },
      {
        id: "A3",
        title: "Products or services customers call about",
        help: "A short list is enough; detailed material goes in section E.",
      },
    ],
  },
  {
    id: "B",
    title: "B. Calls and volume",
    questions: [
      { id: "B1", title: "Average number of calls per day" },
      {
        id: "B2",
        title: "Maximum number of concurrent calls",
        help: "The highest number of calls in progress at the same moment.",
      },
      { id: "B3", title: "Average call duration" },
      { id: "B4", title: "Peak hours and peak days or seasons" },
      {
        id: "B5",
        title: "Working hours",
        help: "24x7, or fixed hours (please give the time zone).",
      },
      {
        id: "B6",
        title: "Inbound, outbound, or both?",
        help: "If outbound: for what purpose (reminders, collections, feedback, sales, other).",
      },
      {
        id: "B7",
        title: "Top 5–10 reasons customers call, with a rough share of each",
        help: "Example: order status 35%, billing 20%, complaints 15% ...",
      },
      {
        id: "B8",
        title: "Languages and accents your callers use",
        help: "Also tell us whether callers switch language within a call.",
      },
    ],
  },
  {
    id: "C",
    title: "C. Sample calls",
    intro: "These help us understand real conversations for discovery and the proof of concept.",
    questions: [
      {
        id: "C1",
        title: "Sample call recordings",
        help: "Share how we can receive a few real recordings, or write that they cannot be shared.",
      },
      {
        id: "C2",
        title: "If recordings cannot be shared, please write a few sample scenarios",
        help: "What the caller asks, what the agent says, and how the call ends.",
      },
    ],
  },
  {
    id: "D",
    title: "D. How your agents work today",
    questions: [
      {
        id: "D1",
        title: "What does a human agent do after receiving a call?",
        help: "For example: create a ticket (name the helpdesk tool), follow up, call or triage with other teams. Include every tool, touchpoint, closing and handover step.",
      },
      {
        id: "D2",
        title: "When is a call handed to a human or another team?",
        help: "The rules for escalation, which team receives it, and that team's working hours.",
      },
      {
        id: "D3",
        title: "How do agents verify the caller's identity?",
        help: "OTP, account number, date of birth, registered mobile number, or none.",
      },
      {
        id: "D4",
        title: "What must an agent never say or promise?",
        help: "For example: refunds, discounts, legal or medical advice, delivery dates.",
      },
      {
        id: "D5",
        title: "Anything else your agents should know as part of the day-to-day process",
        help: "Common exceptions, tips, known issues, seasonal changes.",
      },
    ],
  },
  {
    id: "E",
    title: "E. Knowledge the agent will answer from",
    intro: "Please share links or list the file names. Detailed files can follow by email.",
    questions: [
      { id: "E1", title: "Call center FAQ" },
      { id: "E2", title: "Product or service details and price list" },
      {
        id: "E3",
        title: "Policies",
        help: "Refund, cancellation, warranty, delivery, terms of service and similar.",
      },
      { id: "E4", title: "SOPs, scripts, manuals or training material for agents" },
      { id: "E5", title: "How often does this information change, and who keeps it up to date?" },
    ],
  },
  {
    id: "F",
    title: "F. Systems and integrations",
    questions: [
      {
        id: "F1",
        title: "Current telephony setup",
        help: "Provider or platform (for example Exotel, Knowlarity, Twilio, Avaya, Genesys, in-house PBX/SIP), phone numbers in use, and whether you use an IVR menu.",
      },
      {
        id: "F2",
        title: "Do you have an in-house system, WhatsApp, CRM, or a third-party application connected to the call center process?",
        help: "Please name each one and what it is used for.",
      },
      { id: "F3", title: "Can we get API access or a test (sandbox) account for these systems?" },
      {
        id: "F4",
        title: "Technical / IT contact person",
        help: "Name, role, email, phone.",
      },
    ],
  },
  {
    id: "G",
    title: "G. Compliance and data",
    questions: [
      {
        id: "G1",
        title: "Do callers hear a recording or AI disclosure today?",
        help: "And what wording is used.",
      },
      {
        id: "G2",
        title: "Where must call data be stored?",
        help: "Country or region, and preference for cloud or on-premises hosting.",
      },
      {
        id: "G3",
        title: "Regulations or industry rules that apply",
        help: "For example DPDP (India), UAE PDPL, GDPR, RBI, IRDAI, healthcare rules, internal security policies.",
      },
      { id: "G4", title: "How long should recordings and transcripts be kept?" },
    ],
  },
  {
    id: "H",
    title: "H. Goals and project",
    questions: [
      {
        id: "H1",
        title: "What should the AI agent achieve?",
        help: "For example: share of calls resolved without a human, shorter waiting time, higher customer satisfaction, lower cost per call.",
      },
      {
        id: "H2",
        title: "Your current numbers for these goals",
        help: "So we can show the difference after go-live.",
      },
      {
        id: "H3",
        title: "Voice and persona",
        help: "Male or female voice, tone (formal or friendly), agent name, greeting line.",
      },
      {
        id: "H4",
        title: "Decision maker and day-to-day contact for this project",
        help: "Name, role, email, phone.",
      },
      {
        id: "H5",
        title: "Expected timeline",
        help: "Proof of concept, pilot, and go-live dates.",
      },
    ],
  },
];

export const discoveryQuestions = discoverySections.flatMap((section) => section.questions);

export const discoveryAnswerKeys = [
  "saving",
  "volume",
  "plan",
  "contact",
  "date",
  "a1",
  "a2",
  "a3",
  "b1",
  "b2",
  "b3",
  "b4",
  "b5",
  "b6",
  "b7",
  "b8",
  "c1",
  "c2",
  "d1",
  "d2",
  "d3",
  "d4",
  "d5",
  "e1",
  "e2",
  "e3",
  "e4",
  "e5",
  "f1",
  "f2",
  "f3",
  "f4",
  "g1",
  "g2",
  "g3",
  "g4",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
] as const;

export function formatDiscoveryPlain(input: {
  company: string;
  email: string;
  phone: string;
  answers: Record<string, string>;
}): string {
  const lines = [
    `New discovery questionnaire: ${input.company}`,
    `Email: ${input.email}`,
    `Phone: ${input.phone}`,
    "",
  ];
  for (const key of discoveryAnswerKeys) {
    const value = input.answers[key]?.trim();
    lines.push(`${key}: ${value || "Not answered"}`);
  }
  return lines.join("\n");
}

export function formatDiscoveryMessage(input: {
  summary: string;
  company: string;
  filledBy: string;
  email: string;
  phone: string;
  date: string;
  answers: Record<string, string>;
}): string {
  const lines = [
    "AI Call Center Requirements Questionnaire",
    "Prepared by ZillionXAI",
    "",
    "Your answers will help us understand how your customer helpdesk works today, so we can plan the proof of concept and prepare an accurate proposal.",
    "",
    `Pricing estimate: ${input.summary}`,
    "",
    `Company name: ${input.company}`,
    `Filled in by: ${input.filledBy}`,
    `Email: ${input.email}`,
    `Phone: ${input.phone}`,
    `Date: ${input.date}`,
  ];

  for (const section of discoverySections) {
    lines.push("", section.title);
    if (section.intro) lines.push(section.intro);
    for (const question of section.questions) {
      lines.push("", `${question.id}. ${question.title}`, input.answers[question.id]?.trim() ?? "");
    }
  }

  return lines.join("\n");
}
