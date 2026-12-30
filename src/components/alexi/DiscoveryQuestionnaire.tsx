import { useEffect, useId, useState, type FormEvent, type ReactNode } from "react";
import { discoveryAnswerKeys, formatDiscoveryPlain } from "@/content/alexi-questionnaire";
import { discoveryCopy, type DiscoveryCopy } from "@/content/discovery-copy";
import { useLanguage } from "@/i18n/LanguageProvider";
import { readHoneypot, submitDemoRequest } from "@/lib/leads/submit";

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

function unsure(value: string) {
  const text = value.trim();
  return /^not sure$/i.test(text) || text === "غير متأكد";
}

function emailOrUnsure(value: string) {
  return unsure(value) || emailOk(value.trim());
}

function phoneOk(value: string) {
  return /^[0-9+\-().\s]{6,40}$/.test(value.trim());
}

function phoneOrUnsure(value: string) {
  return unsure(value) || phoneOk(value.trim());
}

function urlOrUnsure(value: string) {
  const text = value.trim();
  if (unsure(text)) return true;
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

function shareProblem(step: number, id: string, files: string, link: string, copy: DiscoveryCopy): Problem | null {
  const trimmed = link.trim();
  if (trimmed && !urlOrUnsure(trimmed)) {
    return { step, id, message: copy.errors.link };
  }
  if (!files.trim() && !trimmed) {
    return { step, id, message: copy.errors.share };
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

function validateStep(draft: Draft, step: number, copy: DiscoveryCopy): Problem | null {
  const err = copy.errors;
  if (step === 0) {
    return (
      problem(0, "dq-company", textOk(draft.company), err.company) ||
      problem(0, "dq-name", textOk(draft.name), err.name) ||
      problem(0, "dq-role", textOk(draft.role), err.role) ||
      problem(0, "dq-email", emailOk(draft.email), err.email) ||
      problem(0, "dq-phone", phoneOk(draft.phone), err.phone) ||
      problem(0, "dq-date", Boolean(draft.date), err.date)
    );
  }
  if (step === 1) {
    return (
      problem(1, "dq-a1", textOk(draft.a1), err.a1) ||
      problem(1, "dq-a2", urlOrUnsure(draft.a2), err.a2) ||
      problem(1, "dq-a3", textOk(draft.a3), err.a3)
    );
  }
  if (step === 2) {
    return (
      problem(2, "dq-b1", textOk(draft.b1), err.b1) ||
      problem(2, "dq-b2", textOk(draft.b2), err.b2) ||
      problem(2, "dq-b3", textOk(draft.b3), err.b3) ||
      problem(2, "dq-b4", textOk(draft.b4), err.b4) ||
      problem(2, "dq-hours", Boolean(draft.hours), err.hours) ||
      problem(2, "dq-hours-detail", draft.hours !== "Fixed hours" || textOk(draft.hoursDetail), err.hoursDetail) ||
      problem(2, "dq-direction", Boolean(draft.direction), err.direction) ||
      problem(2, "dq-purposes", draft.direction === "Inbound" || draft.purposes.length > 0, err.purposes) ||
      problem(2, "dq-b7", textOk(draft.b7), err.b7) ||
      problem(2, "dq-b8", textOk(draft.b8), err.b8)
    );
  }
  if (step === 3) {
    return shareProblem(3, "dq-c1-link", draft.c1Files, draft.c1Link, copy) || problem(3, "dq-c2", textOk(draft.c2), err.c2);
  }
  if (step === 4) {
    return (
      problem(4, "dq-d1", textOk(draft.d1), err.d1) ||
      problem(4, "dq-d2", textOk(draft.d2), err.d2) ||
      problem(4, "dq-verify", draft.verify.length > 0 || textOk(draft.verifyOther), err.verify) ||
      problem(4, "dq-d4", textOk(draft.d4), err.d4) ||
      problem(4, "dq-d5", textOk(draft.d5), err.d5)
    );
  }
  if (step === 5) {
    return (
      shareProblem(5, "dq-e1-link", draft.e1Files, draft.e1Link, copy) ||
      shareProblem(5, "dq-e2-link", draft.e2Files, draft.e2Link, copy) ||
      shareProblem(5, "dq-e3-link", draft.e3Files, draft.e3Link, copy) ||
      shareProblem(5, "dq-e4-link", draft.e4Files, draft.e4Link, copy) ||
      problem(5, "dq-e5", textOk(draft.e5), err.e5)
    );
  }
  if (step === 6) {
    return (
      problem(6, "dq-f1-provider", textOk(draft.f1Provider), err.provider) ||
      problem(6, "dq-f1-numbers", textOk(draft.f1Numbers), err.numbers) ||
      problem(6, "dq-ivr", Boolean(draft.ivr), err.ivr) ||
      problem(6, "dq-f2", textOk(draft.f2), err.f2) ||
      problem(6, "dq-api", Boolean(draft.api), err.api) ||
      problem(6, "dq-f4-name", textOk(draft.f4Name), err.f4Name) ||
      problem(6, "dq-f4-role", textOk(draft.f4Role), err.f4Role) ||
      problem(6, "dq-f4-email", emailOrUnsure(draft.f4Email), err.f4Email) ||
      problem(6, "dq-f4-phone", phoneOrUnsure(draft.f4Phone), err.f4Phone)
    );
  }
  if (step === 7) {
    return (
      problem(7, "dq-disclosure", Boolean(draft.disclosure), err.disclosure) ||
      problem(7, "dq-g2", textOk(draft.g2), err.g2) ||
      problem(7, "dq-g3", textOk(draft.g3), err.g3) ||
      problem(7, "dq-g4", textOk(draft.g4), err.g4)
    );
  }
  return (
    problem(8, "dq-goals", draft.goals.length > 0 || textOk(draft.goalOther), err.goals) ||
    problem(8, "dq-h2-resolved", textOk(draft.h2Resolved), err.h2Resolved) ||
    problem(8, "dq-h2-wait", textOk(draft.h2Wait), err.h2Wait) ||
    problem(8, "dq-h2-csat", textOk(draft.h2Csat), err.h2Csat) ||
    problem(8, "dq-h2-cost", textOk(draft.h2Cost), err.h2Cost) ||
    problem(8, "dq-voice", Boolean(draft.voice), err.voice) ||
    problem(8, "dq-tone", Boolean(draft.tone), err.tone) ||
    problem(8, "dq-agent-name", textOk(draft.agentName), err.agentName) ||
    problem(8, "dq-greeting", textOk(draft.greeting), err.greeting) ||
    problem(8, "dq-dm-name", textOk(draft.dmName), err.dmName) ||
    problem(8, "dq-dm-role", textOk(draft.dmRole), err.dmRole) ||
    problem(8, "dq-dm-email", emailOrUnsure(draft.dmEmail), err.dmEmail) ||
    problem(8, "dq-dm-phone", phoneOrUnsure(draft.dmPhone), err.dmPhone) ||
    problem(8, "dq-day-name", textOk(draft.dayName), err.dayName) ||
    problem(8, "dq-day-role", textOk(draft.dayRole), err.dayRole) ||
    problem(8, "dq-day-email", emailOrUnsure(draft.dayEmail), err.dayEmail) ||
    problem(8, "dq-day-phone", phoneOrUnsure(draft.dayPhone), err.dayPhone) ||
    problem(8, "dq-h5", textOk(draft.h5), err.h5)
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
  options: { value: string; label: string }[];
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
          const pressed = multiple ? value.includes(option.value) : value === option.value;
          return (
            <button
              key={option.value}
              type="button"
              className="dq-chip"
              aria-pressed={pressed}
              onClick={() => {
                if (Array.isArray(value)) {
                  onChange(value.includes(option.value) ? value.filter((item) => item !== option.value) : [...value, option.value]);
                  return;
                }
                onChange(option.value);
              }}
            >
              {option.label}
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
  copy,
}: {
  fileId: string;
  linkId: string;
  files: string;
  link: string;
  onFiles: (names: string) => void;
  onLink: (value: string) => void;
  invalidId: string;
  copy: DiscoveryCopy;
}) {
  return (
    <div className="dq-row">
      <Field id={fileId} label={copy.upload}>
        <input
          id={fileId}
          className="dq-input"
          type="file"
          multiple
          onChange={(event) => onFiles(fileNames(event.target.files))}
        />
        {files ? <span className="dq-hint">{copy.selected} {files}</span> : null}
      </Field>
      <Field id={linkId} label={copy.shareLink}>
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
  const { lang } = useLanguage();
  const copy = discoveryCopy[lang];
  const steps = copy.steps;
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
    const next = validateStep(draft, step, copy);
    if (next) {
      showProblem(next);
      return;
    }
    setError("");
    setInvalidId("");
    setStep((current) => Math.min(steps.length - 1, current + 1));
  }

  async function send(form: HTMLFormElement) {
    for (let index = 0; index < steps.length; index += 1) {
      const next = validateStep(draft, index, copy);
      if (next) {
        showProblem(next);
        return;
      }
    }
    const answers = buildAnswers(draft, quote);
    for (const key of discoveryAnswerKeys) {
      if ((answers[key] ?? "").length > 2000) {
        setError(copy.errors.shorten);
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
      setError(copy.errors.shorten);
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
      setError(copy.errors.send);
    } finally {
      setSending(false);
    }
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step < steps.length - 1) {
      advance();
      return;
    }
    void send(event.currentTarget);
  }

  const last = step === steps.length - 1;
  const stepLabel = copy.stepOf.replace("{step}", String(step + 1)).replace("{total}", String(steps.length));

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
            <h2 id={titleId}>{copy.title}</h2>
          </div>
          <div className="dq-saving">
            <div>{copy.saving}</div>
            <strong>{quote.saving}</strong>
            <div>{quote.volume}</div>
            <div>{copy.recommended} {quote.plan}</div>
          </div>
          <nav className="dq-nav" aria-label={copy.sections}>
            {steps.map((item, index) => (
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
              <div>{stepLabel}</div>
              <div className="dq-bar" aria-hidden="true">
                <div style={{ width: `${Math.round(((step + 1) / steps.length) * 100)}%` }} />
              </div>
            </div>
            <button type="button" className="dq-close" onClick={onClose}>
              {copy.close}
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
                <h3>{copy.thanks}</h3>
                <p>{copy.thanksBody}</p>
              </section>
            ) : null}

            <section hidden={sent || step !== 0} className="dq-step">
              <header>
                <h3>{copy.detailsTitle}</h3>
                <p>{copy.detailsHint}</p>
              </header>
              <div className="dq-row">
                <Field id="dq-company" label={copy.company}>
                  <input id="dq-company" className="dq-input" autoComplete="organization" maxLength={160} value={draft.company} aria-invalid={invalidId === "dq-company"} onChange={(event) => setText("company", event.target.value)} />
                </Field>
                <Field id="dq-name" label={copy.name}>
                  <input id="dq-name" className="dq-input" autoComplete="name" maxLength={80} value={draft.name} aria-invalid={invalidId === "dq-name"} onChange={(event) => setText("name", event.target.value)} />
                </Field>
                <Field id="dq-role" label={copy.role}>
                  <input id="dq-role" className="dq-input" autoComplete="organization-title" maxLength={80} value={draft.role} aria-invalid={invalidId === "dq-role"} onChange={(event) => setText("role", event.target.value)} />
                </Field>
                <Field id="dq-email" label={copy.email}>
                  <input id="dq-email" className="dq-input" type="email" autoComplete="email" maxLength={254} value={draft.email} aria-invalid={invalidId === "dq-email"} onChange={(event) => setText("email", event.target.value)} />
                </Field>
                <Field id="dq-phone" label={copy.phone}>
                  <input id="dq-phone" className="dq-input" type="tel" autoComplete="tel" maxLength={40} value={draft.phone} aria-invalid={invalidId === "dq-phone"} onChange={(event) => setText("phone", event.target.value)} />
                </Field>
                <Field id="dq-date" label={copy.date}>
                  <input id="dq-date" className="dq-input" type="date" value={draft.date} aria-invalid={invalidId === "dq-date"} onChange={(event) => setText("date", event.target.value)} />
                </Field>
              </div>
            </section>

            <section hidden={sent || step !== 1} className="dq-step">
              <h3>{copy.companyTitle}</h3>
              <Field id="dq-a1" label={copy.a1} hint={copy.a1Hint}>
                <textarea id="dq-a1" className="dq-input" rows={4} maxLength={1200} value={draft.a1} aria-invalid={invalidId === "dq-a1"} onChange={(event) => setText("a1", event.target.value)} />
              </Field>
              <Field id="dq-a2" label={copy.a2}>
                <input id="dq-a2" className="dq-input" type="text" inputMode="url" placeholder="https://" maxLength={300} value={draft.a2} aria-invalid={invalidId === "dq-a2"} onChange={(event) => setText("a2", event.target.value)} />
              </Field>
              <Field id="dq-a3" label={copy.a3} hint={copy.a3Hint}>
                <textarea id="dq-a3" className="dq-input" rows={4} maxLength={1200} value={draft.a3} aria-invalid={invalidId === "dq-a3"} onChange={(event) => setText("a3", event.target.value)} />
              </Field>
            </section>

            <section hidden={sent || step !== 2} className="dq-step">
              <h3>{copy.callsTitle}</h3>
              <div className="dq-row">
                <Field id="dq-b1" label={copy.b1}>
                  <input id="dq-b1" className="dq-input" inputMode="numeric" maxLength={80} value={draft.b1} aria-invalid={invalidId === "dq-b1"} onChange={(event) => setText("b1", event.target.value)} />
                </Field>
                <Field id="dq-b2" label={copy.b2}>
                  <input id="dq-b2" className="dq-input" inputMode="numeric" maxLength={80} value={draft.b2} aria-invalid={invalidId === "dq-b2"} onChange={(event) => setText("b2", event.target.value)} />
                </Field>
                <Field id="dq-b3" label={copy.b3}>
                  <input id="dq-b3" className="dq-input" maxLength={80} value={draft.b3} aria-invalid={invalidId === "dq-b3"} onChange={(event) => setText("b3", event.target.value)} />
                </Field>
                <Field id="dq-b4" label={copy.b4}>
                  <input id="dq-b4" className="dq-input" maxLength={160} value={draft.b4} aria-invalid={invalidId === "dq-b4"} onChange={(event) => setText("b4", event.target.value)} />
                </Field>
              </div>
              <Chips id="dq-hours" label={copy.b5} options={copy.hours} value={draft.hours} onChange={(value) => setText("hours", String(value))} />
              <Field id="dq-hours-detail" label={copy.hoursDetail}>
                <input id="dq-hours-detail" className="dq-input" maxLength={160} value={draft.hoursDetail} aria-invalid={invalidId === "dq-hours-detail"} onChange={(event) => setText("hoursDetail", event.target.value)} />
              </Field>
              <Chips id="dq-direction" label={copy.b6} options={copy.directions} value={draft.direction} onChange={(value) => setText("direction", String(value))} />
              <Chips id="dq-purposes" label={copy.purposes} options={copy.purposeOptions} value={draft.purposes} onChange={(value) => setText("purposes", value as string[])} />
              <Field id="dq-b7" label={copy.b7} hint={copy.b7Hint}>
                <textarea id="dq-b7" className="dq-input" rows={4} maxLength={1200} value={draft.b7} aria-invalid={invalidId === "dq-b7"} onChange={(event) => setText("b7", event.target.value)} />
              </Field>
              <Field id="dq-b8" label={copy.b8} hint={copy.b8Hint}>
                <textarea id="dq-b8" className="dq-input" rows={3} maxLength={1200} value={draft.b8} aria-invalid={invalidId === "dq-b8"} onChange={(event) => setText("b8", event.target.value)} />
              </Field>
            </section>

            <section hidden={sent || step !== 3} className="dq-step">
              <header>
                <h3>{copy.sampleTitle}</h3>
                <p>{copy.sampleHint}</p>
              </header>
              <fieldset className="dq-set">
                <legend>{copy.c1}</legend>
                <ShareRow
                  fileId="dq-c1-files"
                  linkId="dq-c1-link"
                  files={draft.c1Files}
                  link={draft.c1Link}
                  invalidId={invalidId}
                  copy={copy}
                  onFiles={(names) => setText("c1Files", names)}
                  onLink={(value) => setText("c1Link", value)}
                />
              </fieldset>
              <Field id="dq-c2" label={copy.c2} hint={copy.c2Hint}>
                <textarea id="dq-c2" className="dq-input" rows={6} maxLength={1200} value={draft.c2} aria-invalid={invalidId === "dq-c2"} onChange={(event) => setText("c2", event.target.value)} />
              </Field>
            </section>

            <section hidden={sent || step !== 4} className="dq-step">
              <h3>{copy.agentsTitle}</h3>
              <Field id="dq-d1" label={copy.d1} hint={copy.d1Hint}>
                <textarea id="dq-d1" className="dq-input" rows={5} maxLength={1200} value={draft.d1} aria-invalid={invalidId === "dq-d1"} onChange={(event) => setText("d1", event.target.value)} />
              </Field>
              <Field id="dq-d2" label={copy.d2} hint={copy.d2Hint}>
                <textarea id="dq-d2" className="dq-input" rows={4} maxLength={1200} value={draft.d2} aria-invalid={invalidId === "dq-d2"} onChange={(event) => setText("d2", event.target.value)} />
              </Field>
              <Chips id="dq-verify" label={copy.d3} options={copy.verify} value={draft.verify} onChange={(value) => setText("verify", value as string[])} />
              <Field id="dq-verify-other" label={copy.otherDetails}>
                <input id="dq-verify-other" className="dq-input" maxLength={300} value={draft.verifyOther} aria-invalid={invalidId === "dq-verify-other"} onChange={(event) => setText("verifyOther", event.target.value)} />
              </Field>
              <Field id="dq-d4" label={copy.d4} hint={copy.d4Hint}>
                <textarea id="dq-d4" className="dq-input" rows={3} maxLength={1200} value={draft.d4} aria-invalid={invalidId === "dq-d4"} onChange={(event) => setText("d4", event.target.value)} />
              </Field>
              <Field id="dq-d5" label={copy.d5} hint={copy.d5Hint}>
                <textarea id="dq-d5" className="dq-input" rows={3} maxLength={1200} value={draft.d5} aria-invalid={invalidId === "dq-d5"} onChange={(event) => setText("d5", event.target.value)} />
              </Field>
            </section>

            <section hidden={sent || step !== 5} className="dq-step">
              <header>
                <h3>{copy.knowledgeTitle}</h3>
                <p>{copy.knowledgeHint}</p>
              </header>
              <fieldset className="dq-set">
                <legend>{copy.e1}</legend>
                <ShareRow fileId="dq-e1-files" linkId="dq-e1-link" files={draft.e1Files} link={draft.e1Link} invalidId={invalidId} copy={copy} onFiles={(names) => setText("e1Files", names)} onLink={(value) => setText("e1Link", value)} />
              </fieldset>
              <fieldset className="dq-set">
                <legend>{copy.e2}</legend>
                <ShareRow fileId="dq-e2-files" linkId="dq-e2-link" files={draft.e2Files} link={draft.e2Link} invalidId={invalidId} copy={copy} onFiles={(names) => setText("e2Files", names)} onLink={(value) => setText("e2Link", value)} />
              </fieldset>
              <fieldset className="dq-set">
                <legend>{copy.e3}</legend>
                <span className="dq-hint">{copy.e3Hint}</span>
                <ShareRow fileId="dq-e3-files" linkId="dq-e3-link" files={draft.e3Files} link={draft.e3Link} invalidId={invalidId} copy={copy} onFiles={(names) => setText("e3Files", names)} onLink={(value) => setText("e3Link", value)} />
              </fieldset>
              <fieldset className="dq-set">
                <legend>{copy.e4}</legend>
                <ShareRow fileId="dq-e4-files" linkId="dq-e4-link" files={draft.e4Files} link={draft.e4Link} invalidId={invalidId} copy={copy} onFiles={(names) => setText("e4Files", names)} onLink={(value) => setText("e4Link", value)} />
              </fieldset>
              <Field id="dq-e5" label={copy.e5}>
                <textarea id="dq-e5" className="dq-input" rows={3} maxLength={1200} value={draft.e5} aria-invalid={invalidId === "dq-e5"} onChange={(event) => setText("e5", event.target.value)} />
              </Field>
            </section>

            <section hidden={sent || step !== 6} className="dq-step">
              <h3>{copy.systemsTitle}</h3>
              <fieldset className="dq-set">
                <legend>{copy.f1}</legend>
                <div className="dq-row">
                  <Field id="dq-f1-provider" label={copy.provider}>
                    <input id="dq-f1-provider" className="dq-input" placeholder={copy.providerPlaceholder} maxLength={160} value={draft.f1Provider} aria-invalid={invalidId === "dq-f1-provider"} onChange={(event) => setText("f1Provider", event.target.value)} />
                  </Field>
                  <Field id="dq-f1-numbers" label={copy.numbers}>
                    <input id="dq-f1-numbers" className="dq-input" maxLength={200} value={draft.f1Numbers} aria-invalid={invalidId === "dq-f1-numbers"} onChange={(event) => setText("f1Numbers", event.target.value)} />
                  </Field>
                </div>
              </fieldset>
              <Chips id="dq-ivr" label={copy.ivr} options={copy.yesNo} value={draft.ivr} onChange={(value) => setText("ivr", String(value))} />
              <Field id="dq-f2" label={copy.f2} hint={copy.f2Hint}>
                <textarea id="dq-f2" className="dq-input" rows={4} maxLength={1200} value={draft.f2} aria-invalid={invalidId === "dq-f2"} onChange={(event) => setText("f2", event.target.value)} />
              </Field>
              <Chips id="dq-api" label={copy.f3} options={copy.yesNo} value={draft.api} onChange={(value) => setText("api", String(value))} />
              <fieldset className="dq-set">
                <legend>{copy.f4}</legend>
                <div className="dq-row">
                  <Field id="dq-f4-name" label={copy.shortName}>
                    <input id="dq-f4-name" className="dq-input" maxLength={80} value={draft.f4Name} aria-invalid={invalidId === "dq-f4-name"} onChange={(event) => setText("f4Name", event.target.value)} />
                  </Field>
                  <Field id="dq-f4-role" label={copy.shortRole}>
                    <input id="dq-f4-role" className="dq-input" maxLength={80} value={draft.f4Role} aria-invalid={invalidId === "dq-f4-role"} onChange={(event) => setText("f4Role", event.target.value)} />
                  </Field>
                  <Field id="dq-f4-email" label={copy.shortEmail}>
                    <input id="dq-f4-email" className="dq-input" type="text" maxLength={254} value={draft.f4Email} aria-invalid={invalidId === "dq-f4-email"} onChange={(event) => setText("f4Email", event.target.value)} />
                  </Field>
                  <Field id="dq-f4-phone" label={copy.shortPhone}>
                    <input id="dq-f4-phone" className="dq-input" type="text" maxLength={40} value={draft.f4Phone} aria-invalid={invalidId === "dq-f4-phone"} onChange={(event) => setText("f4Phone", event.target.value)} />
                  </Field>
                </div>
              </fieldset>
            </section>

            <section hidden={sent || step !== 7} className="dq-step">
              <h3>{copy.complianceTitle}</h3>
              <Chips id="dq-disclosure" label={copy.g1} options={copy.yesNo} value={draft.disclosure} onChange={(value) => setText("disclosure", String(value))} />
              <Field id="dq-disclosure-wording" label={copy.wording}>
                <input id="dq-disclosure-wording" className="dq-input" maxLength={300} value={draft.disclosureWording} onChange={(event) => setText("disclosureWording", event.target.value)} />
              </Field>
              <Field id="dq-g2" label={copy.g2} hint={copy.g2Hint}>
                <input id="dq-g2" className="dq-input" maxLength={300} value={draft.g2} aria-invalid={invalidId === "dq-g2"} onChange={(event) => setText("g2", event.target.value)} />
              </Field>
              <Field id="dq-g3" label={copy.g3} hint={copy.g3Hint}>
                <textarea id="dq-g3" className="dq-input" rows={3} maxLength={1200} value={draft.g3} aria-invalid={invalidId === "dq-g3"} onChange={(event) => setText("g3", event.target.value)} />
              </Field>
              <Field id="dq-g4" label={copy.g4}>
                <input id="dq-g4" className="dq-input" maxLength={200} value={draft.g4} aria-invalid={invalidId === "dq-g4"} onChange={(event) => setText("g4", event.target.value)} />
              </Field>
            </section>

            <section hidden={sent || step !== 8} className="dq-step">
              <h3>{copy.goalsTitle}</h3>
              <Chips id="dq-goals" label={copy.h1} options={copy.goals} value={draft.goals} onChange={(value) => setText("goals", value as string[])} />
              <Field id="dq-goal-other" label={copy.anotherGoal}>
                <input id="dq-goal-other" className="dq-input" maxLength={200} value={draft.goalOther} aria-invalid={invalidId === "dq-goal-other"} onChange={(event) => setText("goalOther", event.target.value)} />
              </Field>
              <fieldset className="dq-set">
                <legend>{copy.h2}</legend>
                <span className="dq-hint">{copy.h2Hint}</span>
                <div className="dq-row">
                  <Field id="dq-h2-resolved" label={copy.resolved}>
                    <input id="dq-h2-resolved" className="dq-input" placeholder={copy.notSureFine} maxLength={80} value={draft.h2Resolved} aria-invalid={invalidId === "dq-h2-resolved"} onChange={(event) => setText("h2Resolved", event.target.value)} />
                  </Field>
                  <Field id="dq-h2-wait" label={copy.wait}>
                    <input id="dq-h2-wait" className="dq-input" placeholder={copy.notSureFine} maxLength={80} value={draft.h2Wait} aria-invalid={invalidId === "dq-h2-wait"} onChange={(event) => setText("h2Wait", event.target.value)} />
                  </Field>
                  <Field id="dq-h2-csat" label={copy.csat}>
                    <input id="dq-h2-csat" className="dq-input" placeholder={copy.notSureFine} maxLength={80} value={draft.h2Csat} aria-invalid={invalidId === "dq-h2-csat"} onChange={(event) => setText("h2Csat", event.target.value)} />
                  </Field>
                  <Field id="dq-h2-cost" label={copy.cost}>
                    <input id="dq-h2-cost" className="dq-input" placeholder={copy.notSureFine} maxLength={80} value={draft.h2Cost} aria-invalid={invalidId === "dq-h2-cost"} onChange={(event) => setText("h2Cost", event.target.value)} />
                  </Field>
                </div>
              </fieldset>
              <fieldset className="dq-set">
                <legend>{copy.h3}</legend>
                <div className="dq-inline">
                  <Chips id="dq-voice" label={copy.voice} options={copy.voices} value={draft.voice} onChange={(value) => setText("voice", String(value))} />
                  <Chips id="dq-tone" label={copy.tone} options={copy.tones} value={draft.tone} onChange={(value) => setText("tone", String(value))} />
                </div>
                <div className="dq-row">
                  <Field id="dq-agent-name" label={copy.agentName}>
                    <input id="dq-agent-name" className="dq-input" maxLength={80} value={draft.agentName} aria-invalid={invalidId === "dq-agent-name"} onChange={(event) => setText("agentName", event.target.value)} />
                  </Field>
                  <Field id="dq-greeting" label={copy.greeting}>
                    <input id="dq-greeting" className="dq-input" maxLength={200} value={draft.greeting} aria-invalid={invalidId === "dq-greeting"} onChange={(event) => setText("greeting", event.target.value)} />
                  </Field>
                </div>
              </fieldset>
              <fieldset className="dq-set">
                <legend>{copy.h4}</legend>
                <div className="dq-row">
                  <div className="dq-person" role="group" aria-label={copy.decisionMaker}>
                    <div className="dq-person-title">{copy.decisionMaker}</div>
                    <input id="dq-dm-name" className="dq-input" aria-label={`${copy.decisionMaker} ${copy.shortName}`} placeholder={copy.shortName} maxLength={80} value={draft.dmName} aria-invalid={invalidId === "dq-dm-name"} onChange={(event) => setText("dmName", event.target.value)} />
                    <input id="dq-dm-role" className="dq-input" aria-label={`${copy.decisionMaker} ${copy.shortRole}`} placeholder={copy.shortRole} maxLength={80} value={draft.dmRole} aria-invalid={invalidId === "dq-dm-role"} onChange={(event) => setText("dmRole", event.target.value)} />
                    <input id="dq-dm-email" className="dq-input" aria-label={`${copy.decisionMaker} ${copy.shortEmail}`} placeholder={copy.shortEmail} maxLength={254} value={draft.dmEmail} aria-invalid={invalidId === "dq-dm-email"} onChange={(event) => setText("dmEmail", event.target.value)} />
                    <input id="dq-dm-phone" className="dq-input" aria-label={`${copy.decisionMaker} ${copy.shortPhone}`} placeholder={copy.shortPhone} maxLength={40} value={draft.dmPhone} aria-invalid={invalidId === "dq-dm-phone"} onChange={(event) => setText("dmPhone", event.target.value)} />
                  </div>
                  <div className="dq-person" role="group" aria-label={copy.dayContact}>
                    <div className="dq-person-title">{copy.dayContact}</div>
                    <input id="dq-day-name" className="dq-input" aria-label={`${copy.dayContact} ${copy.shortName}`} placeholder={copy.shortName} maxLength={80} value={draft.dayName} aria-invalid={invalidId === "dq-day-name"} onChange={(event) => setText("dayName", event.target.value)} />
                    <input id="dq-day-role" className="dq-input" aria-label={`${copy.dayContact} ${copy.shortRole}`} placeholder={copy.shortRole} maxLength={80} value={draft.dayRole} aria-invalid={invalidId === "dq-day-role"} onChange={(event) => setText("dayRole", event.target.value)} />
                    <input id="dq-day-email" className="dq-input" aria-label={`${copy.dayContact} ${copy.shortEmail}`} placeholder={copy.shortEmail} maxLength={254} value={draft.dayEmail} aria-invalid={invalidId === "dq-day-email"} onChange={(event) => setText("dayEmail", event.target.value)} />
                    <input id="dq-day-phone" className="dq-input" aria-label={`${copy.dayContact} ${copy.shortPhone}`} placeholder={copy.shortPhone} maxLength={40} value={draft.dayPhone} aria-invalid={invalidId === "dq-day-phone"} onChange={(event) => setText("dayPhone", event.target.value)} />
                  </div>
                </div>
              </fieldset>
              <Field id="dq-h5" label={copy.h5} hint={copy.h5Hint}>
                <textarea id="dq-h5" className="dq-input" rows={4} maxLength={1200} value={draft.h5} aria-invalid={invalidId === "dq-h5"} onChange={(event) => setText("h5", event.target.value)} />
              </Field>
            </section>

            {sent ? null : (
              <div className="dq-actions">
                <button type="button" className="dq-back" style={{ visibility: step === 0 ? "hidden" : "visible" }} onClick={() => { setError(""); setInvalidId(""); setStep((current) => Math.max(0, current - 1)); }}>
                  {copy.back}
                </button>
                <button type="submit" className="dq-next" disabled={sending}>
                  {sending ? copy.sending : last ? copy.submit : copy.continue}
                </button>
              </div>
            )}
          </form>
        </main>
      </div>
    </div>
  );
}
