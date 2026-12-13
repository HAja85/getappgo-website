import { useEffect, useId, useState, type FormEvent } from "react";
import { discoveryQuestions, discoverySections, formatDiscoveryMessage } from "@/content/alexi-questionnaire";
import { readHoneypot, submitDemoRequest } from "@/lib/leads/submit";

const emptyAnswers = Object.fromEntries(discoveryQuestions.map((question) => [question.id, ""]));

function today() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

type DiscoveryQuestionnaireProps = {
  open: boolean;
  summary: string;
  onClose: () => void;
};

export function DiscoveryQuestionnaire({ open, summary, onClose }: DiscoveryQuestionnaireProps) {
  const titleId = useId();
  const [company, setCompany] = useState("");
  const [filledBy, setFilledBy] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState(today);
  const [answers, setAnswers] = useState<Record<string, string>>(emptyAnswers);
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
    setStartedAt(Date.now());
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  function markInvalid(id: string, message: string) {
    setInvalidId(id);
    setError(message);
    document.getElementById(id)?.focus();
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (company.trim().length < 2) {
      markInvalid("dq-company", "Please enter the company name.");
      return;
    }
    if (filledBy.trim().length < 2) {
      markInvalid("dq-filled-by", "Please enter the name and role of the person filling this in.");
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      markInvalid("dq-email", "Please enter a valid email.");
      return;
    }
    if (!/^[0-9+\-().\s]{6,40}$/.test(phone.trim())) {
      markInvalid("dq-phone", "Please enter a phone number.");
      return;
    }
    if (!date) {
      markInvalid("dq-date", "Please enter the date.");
      return;
    }
    const missing = discoveryQuestions.find((question) => !answers[question.id]?.trim());
    if (missing) {
      markInvalid(`dq-${missing.id}`, `Please answer ${missing.id}. If you're unsure, write “Not sure”.`);
      return;
    }

    const message = formatDiscoveryMessage({
      summary,
      company: company.trim(),
      filledBy: filledBy.trim(),
      email: email.trim(),
      phone: phone.trim(),
      date,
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
          name: filledBy.trim(),
          company: company.trim(),
          email: email.trim(),
          phone: phone.trim(),
          productSlug: "alexi",
          message,
          intent: "demo",
        },
        { fax: readHoneypot(event.currentTarget), formStartedAt: startedAt, formKind: "discovery" },
      );
      setSent(true);
    } catch {
      setError("Unable to send your questionnaire right now. Please try again in a moment.");
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="ax-modal">
      <div role="dialog" aria-modal="true" aria-labelledby={titleId} className="ax-q">
        {sent ? (
          <div className="ax-q-done">
            <h3 id={titleId}>Thank you</h3>
            <p>Your growth is our commitment. We’re excited to be part of your journey! A ZillionxAI executive will contact you shortly through an email invite.</p>
            <button type="button" className="ax-btn ax-btn-primary" onClick={onClose}>
              Close
            </button>
          </div>
        ) : (
          <form className="ax-form" onSubmit={onSubmit} noValidate>
            <div className="ax-q-head">
              <div>
                <h3 id={titleId}>AI Call Center Requirements Questionnaire</h3>
                <p className="ax-muted">Prepared by ZillionXAI</p>
              </div>
              <button type="button" className="ax-btn" onClick={onClose}>
                Close
              </button>
            </div>
            <p className="ax-muted">
              Your answers will help us understand how your customer helpdesk works today, so we can plan the proof of concept and prepare an accurate proposal. Short answers are fine. If you're unsure, write “Not sure,” and we'll go through it together.
            </p>
            <div className="ax-summary">{summary}</div>
            <div aria-hidden="true" className="sr-only">
              <label htmlFor="dq-fax">Fax</label>
              <input id="dq-fax" name="fax" tabIndex={-1} autoComplete="off" defaultValue="" />
            </div>

            <div className="ax-q-grid">
              <label className="ax-field" htmlFor="dq-company">
                Company name
                <input id="dq-company" autoComplete="organization" value={company} aria-invalid={invalidId === "dq-company"} onChange={(event) => setCompany(event.target.value)} />
              </label>
              <label className="ax-field" htmlFor="dq-filled-by">
                Filled in by (name, role)
                <input id="dq-filled-by" autoComplete="name" value={filledBy} aria-invalid={invalidId === "dq-filled-by"} onChange={(event) => setFilledBy(event.target.value)} />
              </label>
              <label className="ax-field" htmlFor="dq-email">
                Email
                <input id="dq-email" type="email" autoComplete="email" value={email} aria-invalid={invalidId === "dq-email"} onChange={(event) => setEmail(event.target.value)} />
              </label>
              <label className="ax-field" htmlFor="dq-phone">
                Phone
                <input id="dq-phone" type="tel" autoComplete="tel" value={phone} aria-invalid={invalidId === "dq-phone"} onChange={(event) => setPhone(event.target.value)} />
              </label>
              <label className="ax-field" htmlFor="dq-date">
                Date
                <input id="dq-date" type="date" value={date} aria-invalid={invalidId === "dq-date"} onChange={(event) => setDate(event.target.value)} />
              </label>
            </div>

            {discoverySections.map((section) => (
              <section key={section.id} className="ax-q-section" aria-labelledby={`dq-section-${section.id}`}>
                <h4 id={`dq-section-${section.id}`}>{section.title}</h4>
                {section.intro ? <p className="ax-q-help">{section.intro}</p> : null}
                {section.questions.map((question) => (
                  <label key={question.id} className="ax-field" htmlFor={`dq-${question.id}`}>
                    <span>
                      <b>{question.id}.</b> {question.title}
                    </span>
                    {question.help ? <span className="ax-q-help">{question.help}</span> : null}
                    <textarea
                      id={`dq-${question.id}`}
                      rows={3}
                      maxLength={1200}
                      value={answers[question.id] ?? ""}
                      aria-invalid={invalidId === `dq-${question.id}`}
                      onChange={(event) => setAnswers((current) => ({ ...current, [question.id]: event.target.value }))}
                    />
                  </label>
                ))}
              </section>
            ))}

            {error ? (
              <p role="alert" className="ax-note" style={{ color: "#ffb86b" }}>
                {error}
              </p>
            ) : null}
            <div className="ax-q-actions">
              <button type="submit" className="ax-btn ax-btn-primary" disabled={sending}>
                {sending ? "Sending…" : "Submit questionnaire"}
              </button>
              <button type="button" className="ax-btn" onClick={onClose}>
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
