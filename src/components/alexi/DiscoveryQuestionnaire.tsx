import { useEffect, useId, useState, type FormEvent, type ReactNode } from "react";
import { discoveryAnswerKeys, formatDiscoveryPlain } from "@/content/alexi-questionnaire";
import { readHoneypot, submitDemoRequest } from "@/lib/leads/submit";

const STEPS = [
  { key: "1", label: "Your details" },
  { key: "A", label: "Company" },
  { key: "B", label: "Calls and volume" },
  { key: "C", label: "Sample calls" },
  { key: "D", label: "How your agents work" },
  { key: "E", label: "Knowledge base" },
  { key: "F", label: "Systems and integrations" },
  { key: "G", label: "Compliance and data" },
  { key: "H", label: "Goals and project" },
] as const;

const GOALS = ["More calls resolved without a human", "Shorter waiting time", "Higher customer satisfaction", "Lower cost per call"] as const;
const HOURS = ["24x7", "Fixed hours", "Not sure"] as const;
const DIRECTIONS = ["Inbound", "Outbound", "Both"] as const;
const PURPOSES = ["Reminders", "Collections", "Feedback", "Sales", "Other"] as const;
const VERIFY = ["OTP", "Account number", "Date of birth", "Registered mobile number", "None"] as const;
const YES_NO = ["Yes", "No", "Not sure"] as const;
const VOICES = ["Female", "Male"] as const;
const TONES = ["Formal", "Friendly"] as const;

type Draft = {
  company: string;
  name: string;
  role: string;
  email: string;
  phone: string;
  date: string;
  a1: string;
  a2: string;
  a3: string;
  b1: string;
  b2: string;
  b3: string;
  b4: string;
  hours: string;
  hoursDetail: string;
  direction: string;
  purposes: string[];
  b7: string;
  b8: string;
  c1Files: string;
  c1Link: string;
  c2: string;
  d1: string;
  d2: string;
  verify: string[];
  verifyOther: string;
  d4: string;
  d5: string;
  e1Files: string;
  e1Link: string;
  e2Files: string;
  e2Link: string;
  e3Files: string;
  e3Link: string;
  e4Files: string;
  e4Link: string;
  e5: string;
  f1Provider: string;
  f1Numbers: string;
  ivr: string;
  f2: string;
  api: string;
  f4Name: string;
  f4Role: string;
  f4Email: string;
  f4Phone: string;
  disclosure: string;
  disclosureWording: string;
  g2: string;
  g3: string;
  g4: string;
  goals: string[];
  goalOther: string;
  h2Resolved: string;
  h2Wait: string;
  h2Csat: string;
  h2Cost: string;
  voice: string;
  tone: string;
  agentName: string;
  greeting: string;
  dmName: string;
  dmRole: string;
  dmEmail: string;
  dmPhone: string;
  dayName: string;
  dayRole: string;
  dayEmail: string;
  dayPhone: string;
  h5: string;
};

type Problem = { step: number; id: string; message: string };

export type DiscoveryQuote = {
  saving: string;
  volume: string;
  plan: string;
};

function today() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

function emptyDraft(): Draft {
  return {
    company: "",
    name: "",
    role: "",
    email: "",
    phone: "",
    date: today(),
    a1: "",
    a2: "",
    a3: "",
    b1: "",
    b2: "",
    b3: "",
    b4: "",
    hours: "",
    hoursDetail: "",
    direction: "",
    purposes: [],
    b7: "",
    b8: "",
    c1Files: "",
    c1Link: "",
    c2: "",
    d1: "",
    d2: "",
    verify: [],
    verifyOther: "",
    d4: "",
    d5: "",
    e1Files: "",
    e1Link: "",
    e2Files: "",
    e2Link: "",
    e3Files: "",
    e3Link: "",
    e4Files: "",
    e4Link: "",
    e5: "",
    f1Provider: "",
    f1Numbers: "",
    ivr: "",
    f2: "",
    api: "",
    f4Name: "",
    f4Role: "",
    f4Email: "",
    f4Phone: "",
    disclosure: "",
    disclosureWording: "",
    g2: "",
    g3: "",
    g4: "",
    goals: [],
    goalOther: "",
    h2Resolved: "",
    h2Wait: "",
    h2Csat: "",
    h2Cost: "",
    voice: "",
    tone: "",
    agentName: "",
    greeting: "",
    dmName: "",
    dmRole: "",
    dmEmail: "",
    dmPhone: "",
    dayName: "",
    dayRole: "",
    dayEmail: "",
    dayPhone: "",
    h5: "",
  };
}

function textOk(value: string, min = 2) {
  return value.trim().length >= min;
}

function emailOk(value: string) {
  return /^\S+@\S+\.\S+$/.test(value.trim());
}

function emailOrUnsure(value: string) {
  const text = value.trim();
  return /^not sure$/i.test(text) || emailOk(text);
}

function phoneOk(value: string) {
  return /^[0-9+\-().\s]{6,40}$/.test(value.trim());
}

function phoneOrUnsure(value: string) {
  const text = value.trim();
  return /^not sure$/i.test(text) || phoneOk(text);
}

function urlOrUnsure(value: string) {
  const text = value.trim();
  if (/^not sure$/i.test(text)) return true;
  try {
    const url = new URL(text);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function problem(step: number, id: string, ok: boolean, message: string): Problem | null {
  return ok ? null : { step, id, message };
}

function shareProblem(step: number, id: string, files: string, link: string): Problem | null {
  const trimmed = link.trim();
  if (trimmed && !urlOrUnsure(trimmed)) {
    return { step, id, message: "Enter a link starting with https://, or type Not sure." };
  }
  if (!files.trim() && !trimmed) {
    return { step, id, message: "Add a file or a link. If you cannot share either, type Not sure." };
  }
  return null;
}

function line(label: string, value: string) {
  const text = value.trim();
  return text ? `${label}: ${text}` : "";
}

function joinParts(parts: Array<string | false>) {
  return parts.filter((part): part is string => Boolean(part && part.trim())).join("\n");
}

function fileNames(list: FileList | null) {
  if (!list || list.length === 0) return "";
  return Array.from(list)
    .map((file) => file.name)
    .join(", ");
}

function buildAnswers(draft: Draft, quote: DiscoveryQuote): Record<string, string> {
  const person = (title: string, name: string, role: string, email: string, phone: string) =>
    joinParts([title, line("Name", name), line("Role", role), line("Email", email), line("Phone", phone)]);

  return {
    saving: quote.saving,
    volume: quote.volume,
    plan: quote.plan,
    contact: `${draft.name.trim()}, ${draft.role.trim()}`,
    date: draft.date,
    a1: draft.a1.trim(),
    a2: draft.a2.trim(),
    a3: draft.a3.trim(),
    b1: draft.b1.trim(),
    b2: draft.b2.trim(),
    b3: draft.b3.trim(),
    b4: draft.b4.trim(),
    b5: joinParts([draft.hours, draft.hours === "Fixed hours" ? draft.hoursDetail.trim() : ""]),
    b6: joinParts([draft.direction, draft.purposes.length ? `Outbound for: ${draft.purposes.join(", ")}` : ""]),
    b7: draft.b7.trim(),
    b8: draft.b8.trim(),
    c1: joinParts([draft.c1Files.trim() ? `Files: ${draft.c1Files.trim()}` : "", draft.c1Link.trim() ? `Link: ${draft.c1Link.trim()}` : ""]),
    c2: draft.c2.trim(),
    d1: draft.d1.trim(),
    d2: draft.d2.trim(),
    d3: joinParts([draft.verify.join(", "), draft.verifyOther.trim() ? `Other: ${draft.verifyOther.trim()}` : ""]),
    d4: draft.d4.trim(),
    d5: draft.d5.trim(),
    e1: joinParts([draft.e1Files.trim() ? `Files: ${draft.e1Files.trim()}` : "", draft.e1Link.trim() ? `Link: ${draft.e1Link.trim()}` : ""]),
    e2: joinParts([draft.e2Files.trim() ? `Files: ${draft.e2Files.trim()}` : "", draft.e2Link.trim() ? `Link: ${draft.e2Link.trim()}` : ""]),
    e3: joinParts([draft.e3Files.trim() ? `Files: ${draft.e3Files.trim()}` : "", draft.e3Link.trim() ? `Link: ${draft.e3Link.trim()}` : ""]),
    e4: joinParts([draft.e4Files.trim() ? `Files: ${draft.e4Files.trim()}` : "", draft.e4Link.trim() ? `Link: ${draft.e4Link.trim()}` : ""]),
    e5: draft.e5.trim(),
    f1: joinParts([line("Provider", draft.f1Provider), line("Numbers", draft.f1Numbers), draft.ivr ? `IVR: ${draft.ivr}` : ""]),
    f2: draft.f2.trim(),
    f3: draft.api,
    f4: person("Technical contact", draft.f4Name, draft.f4Role, draft.f4Email, draft.f4Phone),
    g1: joinParts([draft.disclosure, draft.disclosureWording.trim()]),
    g2: draft.g2.trim(),
    g3: draft.g3.trim(),
    g4: draft.g4.trim(),
    h1: joinParts([draft.goals.join(", "), draft.goalOther.trim()]),
    h2: joinParts([
      line("Calls resolved without a human", draft.h2Resolved),
      line("Average waiting time", draft.h2Wait),
      line("Customer satisfaction", draft.h2Csat),
      line("Cost per call (AED)", draft.h2Cost),
    ]),
    h3: joinParts([
      draft.voice ? `Voice: ${draft.voice}` : "",
      draft.tone ? `Tone: ${draft.tone}` : "",
      line("Agent name", draft.agentName),
      line("Greeting", draft.greeting),
    ]),
    h4: joinParts([
      person("Decision maker", draft.dmName, draft.dmRole, draft.dmEmail, draft.dmPhone),
      person("Day-to-day contact", draft.dayName, draft.dayRole, draft.dayEmail, draft.dayPhone),
    ]),
    h5: draft.h5.trim(),
  };
}

function validateStep(draft: Draft, step: number): Problem | null {
  if (step === 0) {
    return (
      problem(0, "dq-company", textOk(draft.company), "Please enter the company name.") ||
      problem(0, "dq-name", textOk(draft.name), "Please enter your name.") ||
      problem(0, "dq-role", textOk(draft.role), "Please enter your role.") ||
      problem(0, "dq-email", emailOk(draft.email), "Please enter a valid work email.") ||
      problem(0, "dq-phone", phoneOk(draft.phone), "Please enter a phone number.") ||
      problem(0, "dq-date", Boolean(draft.date), "Please enter the date.")
    );
  }
  if (step === 1) {
    return (
      problem(1, "dq-a1", textOk(draft.a1), "Please answer A1. If you're unsure, write Not sure.") ||
      problem(1, "dq-a2", urlOrUnsure(draft.a2), "Enter the website, or type Not sure.") ||
      problem(1, "dq-a3", textOk(draft.a3), "Please answer A3. If you're unsure, write Not sure.")
    );
  }
  if (step === 2) {
    return (
      problem(2, "dq-b1", textOk(draft.b1), "Please answer B1. If you're unsure, write Not sure.") ||
      problem(2, "dq-b2", textOk(draft.b2), "Please answer B2. If you're unsure, write Not sure.") ||
      problem(2, "dq-b3", textOk(draft.b3), "Please answer B3. If you're unsure, write Not sure.") ||
      problem(2, "dq-b4", textOk(draft.b4), "Please answer B4. If you're unsure, write Not sure.") ||
      problem(2, "dq-hours", Boolean(draft.hours), "Choose the working hours.") ||
      problem(2, "dq-hours-detail", draft.hours !== "Fixed hours" || textOk(draft.hoursDetail), "Enter the fixed hours and time zone, or type Not sure.") ||
      problem(2, "dq-direction", Boolean(draft.direction), "Choose inbound, outbound, or both.") ||
      problem(2, "dq-purposes", draft.direction === "Inbound" || draft.purposes.length > 0, "Choose what outbound calls are for.") ||
      problem(2, "dq-b7", textOk(draft.b7), "Please answer B7. If you're unsure, write Not sure.") ||
      problem(2, "dq-b8", textOk(draft.b8), "Please answer B8. If you're unsure, write Not sure.")
    );
  }
  if (step === 3) {
    return shareProblem(3, "dq-c1-link", draft.c1Files, draft.c1Link) || problem(3, "dq-c2", textOk(draft.c2), "Please answer C2. If you're unsure, write Not sure.");
  }
  if (step === 4) {
    return (
      problem(4, "dq-d1", textOk(draft.d1), "Please answer D1. If you're unsure, write Not sure.") ||
      problem(4, "dq-d2", textOk(draft.d2), "Please answer D2. If you're unsure, write Not sure.") ||
      problem(4, "dq-verify", draft.verify.length > 0 || textOk(draft.verifyOther), "Choose how agents verify the caller, or describe it.") ||
      problem(4, "dq-d4", textOk(draft.d4), "Please answer D4. If you're unsure, write Not sure.") ||
      problem(4, "dq-d5", textOk(draft.d5), "Please answer D5. If you're unsure, write Not sure.")
    );
  }
  if (step === 5) {
    return (
      shareProblem(5, "dq-e1-link", draft.e1Files, draft.e1Link) ||
      shareProblem(5, "dq-e2-link", draft.e2Files, draft.e2Link) ||
      shareProblem(5, "dq-e3-link", draft.e3Files, draft.e3Link) ||
      shareProblem(5, "dq-e4-link", draft.e4Files, draft.e4Link) ||
      problem(5, "dq-e5", textOk(draft.e5), "Please answer E5. If you're unsure, write Not sure.")
    );
  }
  if (step === 6) {
    return (
      problem(6, "dq-f1-provider", textOk(draft.f1Provider), "Name the telephony provider, or type Not sure.") ||
      problem(6, "dq-f1-numbers", textOk(draft.f1Numbers), "Enter the phone numbers, or type Not sure.") ||
      problem(6, "dq-ivr", Boolean(draft.ivr), "Choose whether you use an IVR menu.") ||
      problem(6, "dq-f2", textOk(draft.f2), "Please answer F2. If you're unsure, write Not sure.") ||
      problem(6, "dq-api", Boolean(draft.api), "Choose whether API or sandbox access is available.") ||
      problem(6, "dq-f4-name", textOk(draft.f4Name), "Enter the technical contact's name, or type Not sure.") ||
      problem(6, "dq-f4-role", textOk(draft.f4Role), "Enter the technical contact's role, or type Not sure.") ||
      problem(6, "dq-f4-email", emailOrUnsure(draft.f4Email), "Enter the technical contact's email, or type Not sure.") ||
      problem(6, "dq-f4-phone", phoneOrUnsure(draft.f4Phone), "Enter the technical contact's phone, or type Not sure.")
    );
  }
  if (step === 7) {
    return (
      problem(7, "dq-disclosure", Boolean(draft.disclosure), "Choose whether callers hear a disclosure today.") ||
      problem(7, "dq-g2", textOk(draft.g2), "Please answer G2. If you're unsure, write Not sure.") ||
      problem(7, "dq-g3", textOk(draft.g3), "Please answer G3. If you're unsure, write Not sure.") ||
      problem(7, "dq-g4", textOk(draft.g4), "Please answer G4. If you're unsure, write Not sure.")
    );
  }
  return (
    problem(8, "dq-goals", draft.goals.length > 0 || textOk(draft.goalOther), "Choose a goal, or write another one.") ||
    problem(8, "dq-h2-resolved", textOk(draft.h2Resolved), "Enter the current resolved-without-a-human figure, or Not sure.") ||
    problem(8, "dq-h2-wait", textOk(draft.h2Wait), "Enter the average waiting time, or Not sure.") ||
    problem(8, "dq-h2-csat", textOk(draft.h2Csat), "Enter the customer satisfaction score, or Not sure.") ||
    problem(8, "dq-h2-cost", textOk(draft.h2Cost), "Enter the cost per call, or Not sure.") ||
    problem(8, "dq-voice", Boolean(draft.voice), "Choose a voice.") ||
    problem(8, "dq-tone", Boolean(draft.tone), "Choose a tone.") ||
    problem(8, "dq-agent-name", textOk(draft.agentName), "Enter the agent name, or type Not sure.") ||
    problem(8, "dq-greeting", textOk(draft.greeting), "Enter the greeting line, or type Not sure.") ||
    problem(8, "dq-dm-name", textOk(draft.dmName), "Enter the decision maker's name, or type Not sure.") ||
    problem(8, "dq-dm-role", textOk(draft.dmRole), "Enter the decision maker's role, or type Not sure.") ||
    problem(8, "dq-dm-email", emailOrUnsure(draft.dmEmail), "Enter the decision maker's email, or type Not sure.") ||
    problem(8, "dq-dm-phone", phoneOrUnsure(draft.dmPhone), "Enter the decision maker's phone, or type Not sure.") ||
    problem(8, "dq-day-name", textOk(draft.dayName), "Enter the day-to-day contact's name, or type Not sure.") ||
    problem(8, "dq-day-role", textOk(draft.dayRole), "Enter the day-to-day contact's role, or type Not sure.") ||
    problem(8, "dq-day-email", emailOrUnsure(draft.dayEmail), "Enter the day-to-day contact's email, or type Not sure.") ||
    problem(8, "dq-day-phone", phoneOrUnsure(draft.dayPhone), "Enter the day-to-day contact's phone, or type Not sure.") ||
    problem(8, "dq-h5", textOk(draft.h5), "Please answer H5. If you're unsure, write Not sure.")
  );
}

function Field({ id, label, hint, children }: { id: string; label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="dq-label" htmlFor={id}>
      <span>{label}</span>
      {hint ? <span className="dq-hint">{hint}</span> : null}
      {children}
    </label>
  );
}

function Chips({
  id,
  label,
  hint,
  options,
  value,
  onChange,
}: {
  id: string;
  label: string;
  hint?: string;
  options: readonly string[];
  value: string | string[];
  onChange: (next: string | string[]) => void;
}) {
  const multiple = Array.isArray(value);
  return (
    <fieldset className="dq-set" id={id} tabIndex={-1}>
      <legend>{label}</legend>
      {hint ? <span className="dq-hint">{hint}</span> : null}
      <div className="dq-chips">
        {options.map((option) => {
          const pressed = multiple ? value.includes(option) : value === option;
          return (
            <button
              key={option}
              type="button"
              className="dq-chip"
              aria-pressed={pressed}
              onClick={() => {
                if (Array.isArray(value)) {
                  onChange(value.includes(option) ? value.filter((item) => item !== option) : [...value, option]);
                  return;
                }
                onChange(option);
              }}
            >
              {option}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

function ShareRow({
  fileId,
  linkId,
  files,
  link,
  onFiles,
  onLink,
  invalidId,
}: {
  fileId: string;
  linkId: string;
  files: string;
  link: string;
  onFiles: (names: string) => void;
  onLink: (value: string) => void;
  invalidId: string;
}) {
  return (
    <div className="dq-row">
      <Field id={fileId} label="Upload files">
        <input
          id={fileId}
          className="dq-input"
          type="file"
          multiple
          onChange={(event) => onFiles(fileNames(event.target.files))}
        />
        {files ? <span className="dq-hint">Selected: {files}</span> : null}
      </Field>
      <Field id={linkId} label="Or share a link">
        <input
          id={linkId}
          className="dq-input"
          type="text"
          inputMode="url"
          placeholder="https://"
          maxLength={300}
          value={link}
          aria-invalid={invalidId === linkId}
          onChange={(event) => onLink(event.target.value)}
        />
      </Field>
    </div>
  );
}

export function DiscoveryQuestionnaire({ open, quote, onClose }: { open: boolean; quote: DiscoveryQuote; onClose: () => void }) {
  const titleId = useId();
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [error, setError] = useState("");
  const [invalidId, setInvalidId] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [startedAt, setStartedAt] = useState(() => Date.now());

  useEffect(() => {
    if (!open) return;
    setSent(false);
    setError("");
    setInvalidId("");
    setStep(0);
    setStartedAt(Date.now());
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open || !invalidId) return;
    document.getElementById(invalidId)?.focus();
  }, [open, invalidId, step]);

  if (!open) return null;

  function setText<K extends keyof Draft>(key: K, value: Draft[K]) {
    setDraft((current) => ({ ...current, [key]: value }));
  }

  function showProblem(next: Problem) {
    setStep(next.step);
    setInvalidId(next.id);
    setError(next.message);
  }

  function advance() {
    const next = validateStep(draft, step);
    if (next) {
      showProblem(next);
      return;
    }
    setError("");
    setInvalidId("");
    setStep((current) => Math.min(STEPS.length - 1, current + 1));
  }

  async function send(form: HTMLFormElement) {
    for (let index = 0; index < STEPS.length; index += 1) {
      const next = validateStep(draft, index);
      if (next) {
        showProblem(next);
        return;
      }
    }
    const answers = buildAnswers(draft, quote);
    for (const key of discoveryAnswerKeys) {
      if ((answers[key] ?? "").length > 2000) {
        setError("Please shorten a few answers and submit again.");
        return;
      }
    }
    const message = formatDiscoveryPlain({
      company: draft.company.trim(),
      email: draft.email.trim(),
      phone: draft.phone.trim(),
      answers,
    });
    if (message.length > 28000) {
      setError("Please shorten a few answers and submit again.");
      return;
    }
    setSending(true);
    setError("");
    try {
      await submitDemoRequest(
        {
          name: draft.name.trim(),
          company: draft.company.trim(),
          email: draft.email.trim(),
          phone: draft.phone.trim(),
          productSlug: "alexi",
          message,
          intent: "demo",
        },
        { fax: readHoneypot(form), formStartedAt: startedAt, formKind: "discovery", answers },
      );
      setSent(true);
    } catch {
      setError("Unable to send your questionnaire right now. Please try again in a moment.");
    } finally {
      setSending(false);
    }
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step < STEPS.length - 1) {
      advance();
      return;
    }
    void send(event.currentTarget);
  }

  const last = step === STEPS.length - 1;

  return (
    <div className="ax-modal" onMouseDown={onClose}>
      <div
        className="dq"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <aside className="dq-side">
          <div>
            <div className="dq-kicker">ZillionXAI</div>
            <h2 id={titleId}>AI Call Center Discovery</h2>
          </div>
          <div className="dq-saving">
            <div>Projected saving a year</div>
            <strong>{quote.saving}</strong>
            <div>{quote.volume}</div>
            <div>Recommended: {quote.plan}</div>
          </div>
          <nav className="dq-nav" aria-label="Sections">
            {STEPS.map((item, index) => (
              <button
                key={item.key}
                type="button"
                aria-current={index === step && !sent ? "step" : undefined}
                onClick={() => {
                  setError("");
                  setInvalidId("");
                  setSent(false);
                  setStep(index);
                }}
              >
                <span className="dq-badge">{item.key}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        </aside>
        <main className="dq-main">
          <div className="dq-top">
            <div className="dq-progress">
              <div>Step {step + 1} of {STEPS.length}</div>
              <div className="dq-bar" aria-hidden="true">
                <div style={{ width: `${Math.round(((step + 1) / STEPS.length) * 100)}%` }} />
              </div>
            </div>
            <button type="button" className="dq-close" onClick={onClose}>
              Close
            </button>
          </div>
          <form className="dq-form" onSubmit={onSubmit}>
            <input className="dq-hp" tabIndex={-1} autoComplete="off" type="text" name="fax" aria-hidden="true" />
            {error ? (
              <p className="dq-error" role="alert">
                {error}
              </p>
            ) : null}

            {sent ? (
              <section className="dq-done" role="status">
                <h3>Thank you</h3>
                <p>Your answers have been sent to the ZillionXAI sales team. We will be in touch.</p>
              </section>
            ) : null}

            <section hidden={sent || step !== 0} className="dq-step">
              <header>
                <h3>Your details</h3>
                <p>Short answers are fine. If you are unsure, write &quot;Not sure&quot; and we will go through it together.</p>
              </header>
              <div className="dq-row">
                <Field id="dq-company" label="Company name">
                  <input id="dq-company" className="dq-input" autoComplete="organization" maxLength={160} value={draft.company} aria-invalid={invalidId === "dq-company"} onChange={(event) => setText("company", event.target.value)} />
                </Field>
                <Field id="dq-name" label="Your name">
                  <input id="dq-name" className="dq-input" autoComplete="name" maxLength={80} value={draft.name} aria-invalid={invalidId === "dq-name"} onChange={(event) => setText("name", event.target.value)} />
                </Field>
                <Field id="dq-role" label="Your role">
                  <input id="dq-role" className="dq-input" autoComplete="organization-title" maxLength={80} value={draft.role} aria-invalid={invalidId === "dq-role"} onChange={(event) => setText("role", event.target.value)} />
                </Field>
                <Field id="dq-email" label="Work email">
                  <input id="dq-email" className="dq-input" type="email" autoComplete="email" maxLength={254} value={draft.email} aria-invalid={invalidId === "dq-email"} onChange={(event) => setText("email", event.target.value)} />
                </Field>
                <Field id="dq-phone" label="Phone">
                  <input id="dq-phone" className="dq-input" type="tel" autoComplete="tel" maxLength={40} value={draft.phone} aria-invalid={invalidId === "dq-phone"} onChange={(event) => setText("phone", event.target.value)} />
                </Field>
                <Field id="dq-date" label="Date">
                  <input id="dq-date" className="dq-input" type="date" value={draft.date} aria-invalid={invalidId === "dq-date"} onChange={(event) => setText("date", event.target.value)} />
                </Field>
              </div>
            </section>

            <section hidden={sent || step !== 1} className="dq-step">
              <h3>Company</h3>
              <Field id="dq-a1" label="A1. Company profile" hint="What you do, the industry you are in, the regions you serve, and the size of your customer base.">
                <textarea id="dq-a1" className="dq-input" rows={4} maxLength={1200} value={draft.a1} aria-invalid={invalidId === "dq-a1"} onChange={(event) => setText("a1", event.target.value)} />
              </Field>
              <Field id="dq-a2" label="A2. Company website URL">
                <input id="dq-a2" className="dq-input" type="text" inputMode="url" placeholder="https://" maxLength={300} value={draft.a2} aria-invalid={invalidId === "dq-a2"} onChange={(event) => setText("a2", event.target.value)} />
              </Field>
              <Field id="dq-a3" label="A3. Products or services customers call about" hint="A short list is enough; detailed material goes in section E.">
                <textarea id="dq-a3" className="dq-input" rows={4} maxLength={1200} value={draft.a3} aria-invalid={invalidId === "dq-a3"} onChange={(event) => setText("a3", event.target.value)} />
              </Field>
            </section>

            <section hidden={sent || step !== 2} className="dq-step">
              <h3>Calls and volume</h3>
              <div className="dq-row">
                <Field id="dq-b1" label="B1. Average number of calls per day">
                  <input id="dq-b1" className="dq-input" inputMode="numeric" maxLength={80} value={draft.b1} aria-invalid={invalidId === "dq-b1"} onChange={(event) => setText("b1", event.target.value)} />
                </Field>
                <Field id="dq-b2" label="B2. Maximum concurrent calls (most in progress at once)">
                  <input id="dq-b2" className="dq-input" inputMode="numeric" maxLength={80} value={draft.b2} aria-invalid={invalidId === "dq-b2"} onChange={(event) => setText("b2", event.target.value)} />
                </Field>
                <Field id="dq-b3" label="B3. Average call duration">
                  <input id="dq-b3" className="dq-input" maxLength={80} value={draft.b3} aria-invalid={invalidId === "dq-b3"} onChange={(event) => setText("b3", event.target.value)} />
                </Field>
                <Field id="dq-b4" label="B4. Peak hours and peak days or seasons">
                  <input id="dq-b4" className="dq-input" maxLength={160} value={draft.b4} aria-invalid={invalidId === "dq-b4"} onChange={(event) => setText("b4", event.target.value)} />
                </Field>
              </div>
              <Chips id="dq-hours" label="B5. Working hours" options={HOURS} value={draft.hours} onChange={(value) => setText("hours", String(value))} />
              <Field id="dq-hours-detail" label="If fixed, give the hours and time zone">
                <input id="dq-hours-detail" className="dq-input" maxLength={160} value={draft.hoursDetail} aria-invalid={invalidId === "dq-hours-detail"} onChange={(event) => setText("hoursDetail", event.target.value)} />
              </Field>
              <Chips id="dq-direction" label="B6. Inbound, outbound, or both?" options={DIRECTIONS} value={draft.direction} onChange={(value) => setText("direction", String(value))} />
              <Chips id="dq-purposes" label="If outbound, what for?" options={PURPOSES} value={draft.purposes} onChange={(value) => setText("purposes", value as string[])} />
              <Field id="dq-b7" label="B7. Top 5–10 reasons customers call, with a rough share of each" hint="Example: order status 35%, billing 20%, complaints 15%">
                <textarea id="dq-b7" className="dq-input" rows={4} maxLength={1200} value={draft.b7} aria-invalid={invalidId === "dq-b7"} onChange={(event) => setText("b7", event.target.value)} />
              </Field>
              <Field id="dq-b8" label="B8. Languages and accents your callers use" hint="Also tell us whether callers switch language within a call.">
                <textarea id="dq-b8" className="dq-input" rows={3} maxLength={1200} value={draft.b8} aria-invalid={invalidId === "dq-b8"} onChange={(event) => setText("b8", event.target.value)} />
              </Field>
            </section>

            <section hidden={sent || step !== 3} className="dq-step">
              <header>
                <h3>Sample calls</h3>
                <p>These help us understand real conversations for discovery and the proof of concept. File names are included in the email. Share a link so the team can open the files.</p>
              </header>
              <fieldset className="dq-set">
                <legend>C1. Sample call recordings</legend>
                <ShareRow
                  fileId="dq-c1-files"
                  linkId="dq-c1-link"
                  files={draft.c1Files}
                  link={draft.c1Link}
                  invalidId={invalidId}
                  onFiles={(names) => setText("c1Files", names)}
                  onLink={(value) => setText("c1Link", value)}
                />
              </fieldset>
              <Field id="dq-c2" label="C2. If recordings cannot be shared, please write a few sample scenarios" hint="What the caller asks, what the agent says, and how the call ends.">
                <textarea id="dq-c2" className="dq-input" rows={6} maxLength={1200} value={draft.c2} aria-invalid={invalidId === "dq-c2"} onChange={(event) => setText("c2", event.target.value)} />
              </Field>
            </section>

            <section hidden={sent || step !== 4} className="dq-step">
              <h3>How your agents work today</h3>
              <Field id="dq-d1" label="D1. What does a human agent do after receiving a call?" hint="For example: create a ticket (name the helpdesk tool), follow up, call or triage with other teams. Include every tool, touchpoint, closing and handover step.">
                <textarea id="dq-d1" className="dq-input" rows={5} maxLength={1200} value={draft.d1} aria-invalid={invalidId === "dq-d1"} onChange={(event) => setText("d1", event.target.value)} />
              </Field>
              <Field id="dq-d2" label="D2. When is a call handed to a human or another team?" hint="The rules for escalation, which team receives it, and that team's working hours.">
                <textarea id="dq-d2" className="dq-input" rows={4} maxLength={1200} value={draft.d2} aria-invalid={invalidId === "dq-d2"} onChange={(event) => setText("d2", event.target.value)} />
              </Field>
              <Chips id="dq-verify" label="D3. How do agents verify the caller's identity?" options={VERIFY} value={draft.verify} onChange={(value) => setText("verify", value as string[])} />
              <Field id="dq-verify-other" label="Other or details">
                <input id="dq-verify-other" className="dq-input" maxLength={300} value={draft.verifyOther} aria-invalid={invalidId === "dq-verify-other"} onChange={(event) => setText("verifyOther", event.target.value)} />
              </Field>
              <Field id="dq-d4" label="D4. What must an agent never say or promise?" hint="For example: refunds, discounts, legal or medical advice, delivery dates.">
                <textarea id="dq-d4" className="dq-input" rows={3} maxLength={1200} value={draft.d4} aria-invalid={invalidId === "dq-d4"} onChange={(event) => setText("d4", event.target.value)} />
              </Field>
              <Field id="dq-d5" label="D5. Anything else your agents should know as part of the day-to-day process" hint="Common exceptions, tips, known issues, seasonal changes.">
                <textarea id="dq-d5" className="dq-input" rows={3} maxLength={1200} value={draft.d5} aria-invalid={invalidId === "dq-d5"} onChange={(event) => setText("d5", event.target.value)} />
              </Field>
            </section>

            <section hidden={sent || step !== 5} className="dq-step">
              <header>
                <h3>Knowledge the agent will answer from</h3>
                <p>Attach files or share links. File names are included in the email. Share a link so the team can open the files.</p>
              </header>
              <fieldset className="dq-set">
                <legend>E1. Call center FAQ</legend>
                <ShareRow fileId="dq-e1-files" linkId="dq-e1-link" files={draft.e1Files} link={draft.e1Link} invalidId={invalidId} onFiles={(names) => setText("e1Files", names)} onLink={(value) => setText("e1Link", value)} />
              </fieldset>
              <fieldset className="dq-set">
                <legend>E2. Product or service details and price list</legend>
                <ShareRow fileId="dq-e2-files" linkId="dq-e2-link" files={draft.e2Files} link={draft.e2Link} invalidId={invalidId} onFiles={(names) => setText("e2Files", names)} onLink={(value) => setText("e2Link", value)} />
              </fieldset>
              <fieldset className="dq-set">
                <legend>E3. Policies</legend>
                <span className="dq-hint">Refund, cancellation, warranty, delivery, terms of service and similar.</span>
                <ShareRow fileId="dq-e3-files" linkId="dq-e3-link" files={draft.e3Files} link={draft.e3Link} invalidId={invalidId} onFiles={(names) => setText("e3Files", names)} onLink={(value) => setText("e3Link", value)} />
              </fieldset>
              <fieldset className="dq-set">
                <legend>E4. SOPs, scripts, manuals or training material for agents</legend>
                <ShareRow fileId="dq-e4-files" linkId="dq-e4-link" files={draft.e4Files} link={draft.e4Link} invalidId={invalidId} onFiles={(names) => setText("e4Files", names)} onLink={(value) => setText("e4Link", value)} />
              </fieldset>
              <Field id="dq-e5" label="E5. How often does this information change, and who keeps it up to date?">
                <textarea id="dq-e5" className="dq-input" rows={3} maxLength={1200} value={draft.e5} aria-invalid={invalidId === "dq-e5"} onChange={(event) => setText("e5", event.target.value)} />
              </Field>
            </section>

            <section hidden={sent || step !== 6} className="dq-step">
              <h3>Systems and integrations</h3>
              <fieldset className="dq-set">
                <legend>F1. Current telephony setup</legend>
                <div className="dq-row">
                  <Field id="dq-f1-provider" label="Provider or platform">
                    <input id="dq-f1-provider" className="dq-input" placeholder="Exotel, Twilio, Avaya, in-house PBX/SIP" maxLength={160} value={draft.f1Provider} aria-invalid={invalidId === "dq-f1-provider"} onChange={(event) => setText("f1Provider", event.target.value)} />
                  </Field>
                  <Field id="dq-f1-numbers" label="Phone numbers in use">
                    <input id="dq-f1-numbers" className="dq-input" maxLength={200} value={draft.f1Numbers} aria-invalid={invalidId === "dq-f1-numbers"} onChange={(event) => setText("f1Numbers", event.target.value)} />
                  </Field>
                </div>
              </fieldset>
              <Chips id="dq-ivr" label="Do you use an IVR menu?" options={YES_NO} value={draft.ivr} onChange={(value) => setText("ivr", String(value))} />
              <Field id="dq-f2" label="F2. Do you have an in-house system, WhatsApp, CRM, or a third-party application connected to the call center process?" hint="Please name each one and what it is used for.">
                <textarea id="dq-f2" className="dq-input" rows={4} maxLength={1200} value={draft.f2} aria-invalid={invalidId === "dq-f2"} onChange={(event) => setText("f2", event.target.value)} />
              </Field>
              <Chips id="dq-api" label="F3. Can we get API access or a test (sandbox) account for these systems?" options={YES_NO} value={draft.api} onChange={(value) => setText("api", String(value))} />
              <fieldset className="dq-set">
                <legend>F4. Technical / IT contact person</legend>
                <div className="dq-row">
                  <Field id="dq-f4-name" label="Name">
                    <input id="dq-f4-name" className="dq-input" maxLength={80} value={draft.f4Name} aria-invalid={invalidId === "dq-f4-name"} onChange={(event) => setText("f4Name", event.target.value)} />
                  </Field>
                  <Field id="dq-f4-role" label="Role">
                    <input id="dq-f4-role" className="dq-input" maxLength={80} value={draft.f4Role} aria-invalid={invalidId === "dq-f4-role"} onChange={(event) => setText("f4Role", event.target.value)} />
                  </Field>
                  <Field id="dq-f4-email" label="Email">
                    <input id="dq-f4-email" className="dq-input" type="text" maxLength={254} value={draft.f4Email} aria-invalid={invalidId === "dq-f4-email"} onChange={(event) => setText("f4Email", event.target.value)} />
                  </Field>
                  <Field id="dq-f4-phone" label="Phone">
                    <input id="dq-f4-phone" className="dq-input" type="text" maxLength={40} value={draft.f4Phone} aria-invalid={invalidId === "dq-f4-phone"} onChange={(event) => setText("f4Phone", event.target.value)} />
                  </Field>
                </div>
              </fieldset>
            </section>

            <section hidden={sent || step !== 7} className="dq-step">
              <h3>Compliance and data</h3>
              <Chips id="dq-disclosure" label="G1. Do callers hear a recording or AI disclosure today?" options={YES_NO} value={draft.disclosure} onChange={(value) => setText("disclosure", String(value))} />
              <Field id="dq-disclosure-wording" label="What wording is used?">
                <input id="dq-disclosure-wording" className="dq-input" maxLength={300} value={draft.disclosureWording} onChange={(event) => setText("disclosureWording", event.target.value)} />
              </Field>
              <Field id="dq-g2" label="G2. Where must call data be stored?" hint="Country or region, and preference for cloud or on-premises hosting.">
                <input id="dq-g2" className="dq-input" maxLength={300} value={draft.g2} aria-invalid={invalidId === "dq-g2"} onChange={(event) => setText("g2", event.target.value)} />
              </Field>
              <Field id="dq-g3" label="G3. Regulations or industry rules that apply" hint="For example DPDP (India), UAE PDPL, GDPR, RBI, IRDAI, healthcare rules, internal security policies.">
                <textarea id="dq-g3" className="dq-input" rows={3} maxLength={1200} value={draft.g3} aria-invalid={invalidId === "dq-g3"} onChange={(event) => setText("g3", event.target.value)} />
              </Field>
              <Field id="dq-g4" label="G4. How long should recordings and transcripts be kept?">
                <input id="dq-g4" className="dq-input" maxLength={200} value={draft.g4} aria-invalid={invalidId === "dq-g4"} onChange={(event) => setText("g4", event.target.value)} />
              </Field>
            </section>

            <section hidden={sent || step !== 8} className="dq-step">
              <h3>Goals and project</h3>
              <Chips id="dq-goals" label="H1. What should the AI agent achieve?" options={GOALS} value={draft.goals} onChange={(value) => setText("goals", value as string[])} />
              <Field id="dq-goal-other" label="Another goal">
                <input id="dq-goal-other" className="dq-input" maxLength={200} value={draft.goalOther} aria-invalid={invalidId === "dq-goal-other"} onChange={(event) => setText("goalOther", event.target.value)} />
              </Field>
              <fieldset className="dq-set">
                <legend>H2. Your current numbers for these goals</legend>
                <span className="dq-hint">So we can show the difference after go-live.</span>
                <div className="dq-row">
                  <Field id="dq-h2-resolved" label="Calls resolved without a human (%)">
                    <input id="dq-h2-resolved" className="dq-input" placeholder="Not sure is fine" maxLength={80} value={draft.h2Resolved} aria-invalid={invalidId === "dq-h2-resolved"} onChange={(event) => setText("h2Resolved", event.target.value)} />
                  </Field>
                  <Field id="dq-h2-wait" label="Average waiting time">
                    <input id="dq-h2-wait" className="dq-input" placeholder="Not sure is fine" maxLength={80} value={draft.h2Wait} aria-invalid={invalidId === "dq-h2-wait"} onChange={(event) => setText("h2Wait", event.target.value)} />
                  </Field>
                  <Field id="dq-h2-csat" label="Customer satisfaction score">
                    <input id="dq-h2-csat" className="dq-input" placeholder="Not sure is fine" maxLength={80} value={draft.h2Csat} aria-invalid={invalidId === "dq-h2-csat"} onChange={(event) => setText("h2Csat", event.target.value)} />
                  </Field>
                  <Field id="dq-h2-cost" label="Cost per call (AED)">
                    <input id="dq-h2-cost" className="dq-input" placeholder="Not sure is fine" maxLength={80} value={draft.h2Cost} aria-invalid={invalidId === "dq-h2-cost"} onChange={(event) => setText("h2Cost", event.target.value)} />
                  </Field>
                </div>
              </fieldset>
              <fieldset className="dq-set">
                <legend>H3. Voice and persona</legend>
                <div className="dq-inline">
                  <Chips id="dq-voice" label="Voice" options={VOICES} value={draft.voice} onChange={(value) => setText("voice", String(value))} />
                  <Chips id="dq-tone" label="Tone" options={TONES} value={draft.tone} onChange={(value) => setText("tone", String(value))} />
                </div>
                <div className="dq-row">
                  <Field id="dq-agent-name" label="Agent name">
                    <input id="dq-agent-name" className="dq-input" maxLength={80} value={draft.agentName} aria-invalid={invalidId === "dq-agent-name"} onChange={(event) => setText("agentName", event.target.value)} />
                  </Field>
                  <Field id="dq-greeting" label="Greeting line">
                    <input id="dq-greeting" className="dq-input" maxLength={200} value={draft.greeting} aria-invalid={invalidId === "dq-greeting"} onChange={(event) => setText("greeting", event.target.value)} />
                  </Field>
                </div>
              </fieldset>
              <fieldset className="dq-set">
                <legend>H4. Decision maker and day-to-day contact for this project</legend>
                <div className="dq-row">
                  <div className="dq-person" role="group" aria-label="Decision maker">
                    <div className="dq-person-title">Decision maker</div>
                    <input id="dq-dm-name" className="dq-input" aria-label="Decision maker name" placeholder="Name" maxLength={80} value={draft.dmName} aria-invalid={invalidId === "dq-dm-name"} onChange={(event) => setText("dmName", event.target.value)} />
                    <input id="dq-dm-role" className="dq-input" aria-label="Decision maker role" placeholder="Role" maxLength={80} value={draft.dmRole} aria-invalid={invalidId === "dq-dm-role"} onChange={(event) => setText("dmRole", event.target.value)} />
                    <input id="dq-dm-email" className="dq-input" aria-label="Decision maker email" placeholder="Email" maxLength={254} value={draft.dmEmail} aria-invalid={invalidId === "dq-dm-email"} onChange={(event) => setText("dmEmail", event.target.value)} />
                    <input id="dq-dm-phone" className="dq-input" aria-label="Decision maker phone" placeholder="Phone" maxLength={40} value={draft.dmPhone} aria-invalid={invalidId === "dq-dm-phone"} onChange={(event) => setText("dmPhone", event.target.value)} />
                  </div>
                  <div className="dq-person" role="group" aria-label="Day-to-day contact">
                    <div className="dq-person-title">Day-to-day contact</div>
                    <input id="dq-day-name" className="dq-input" aria-label="Day-to-day contact name" placeholder="Name" maxLength={80} value={draft.dayName} aria-invalid={invalidId === "dq-day-name"} onChange={(event) => setText("dayName", event.target.value)} />
                    <input id="dq-day-role" className="dq-input" aria-label="Day-to-day contact role" placeholder="Role" maxLength={80} value={draft.dayRole} aria-invalid={invalidId === "dq-day-role"} onChange={(event) => setText("dayRole", event.target.value)} />
                    <input id="dq-day-email" className="dq-input" aria-label="Day-to-day contact email" placeholder="Email" maxLength={254} value={draft.dayEmail} aria-invalid={invalidId === "dq-day-email"} onChange={(event) => setText("dayEmail", event.target.value)} />
                    <input id="dq-day-phone" className="dq-input" aria-label="Day-to-day contact phone" placeholder="Phone" maxLength={40} value={draft.dayPhone} aria-invalid={invalidId === "dq-day-phone"} onChange={(event) => setText("dayPhone", event.target.value)} />
                  </div>
                </div>
              </fieldset>
              <Field id="dq-h5" label="H5. Expected timeline" hint="Proof of concept, pilot, and go-live dates.">
                <textarea id="dq-h5" className="dq-input" rows={4} maxLength={1200} value={draft.h5} aria-invalid={invalidId === "dq-h5"} onChange={(event) => setText("h5", event.target.value)} />
              </Field>
            </section>

            {sent ? null : (
              <div className="dq-actions">
                <button type="button" className="dq-back" style={{ visibility: step === 0 ? "hidden" : "visible" }} onClick={() => { setError(""); setInvalidId(""); setStep((current) => Math.max(0, current - 1)); }}>
                  Back
                </button>
                <button type="submit" className="dq-next" disabled={sending}>
                  {sending ? "Sending…" : last ? "Submit questionnaire" : "Continue"}
                </button>
              </div>
            )}
          </form>
        </main>
      </div>
    </div>
  );
}
