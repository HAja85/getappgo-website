import { useMemo, useState, type FormEvent } from "react";
import { Seo } from "@/components/seo/Seo";
import { readHoneypot, submitDemoRequest } from "@/lib/leads/submit";
import "@/styles/alexi.css";

type Plan = {
  name: string;
  best: string;
  mins: number;
  items: string[];
  fee: number;
  act: number;
  over: number;
};

const PLANS: Plan[] = [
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
];

const PRESETS = [
  { label: "Healthcare & Clinics", calls: 6000, aht: 2 },
  { label: "Real Estate", calls: 5000, aht: 2.5 },
  { label: "Retail & Hospitality", calls: 10000, aht: 1.5 },
  { label: "Enterprise / Custom", calls: 20000, aht: 2 },
] as const;

const BASE = { preset: -1, agents: 5, salary: 7500, calls: 8000, aht: 1.5, overhead: true };

function money(value: number) {
  return Math.round(value).toLocaleString("en-US");
}

export function AlexiPricingPage() {
  const [preset, setPreset] = useState(BASE.preset);
  const [agents, setAgents] = useState(BASE.agents);
  const [salary, setSalary] = useState(BASE.salary);
  const [calls, setCalls] = useState(BASE.calls);
  const [aht, setAht] = useState(BASE.aht);
  const [overhead, setOverhead] = useState(BASE.overhead);
  const [tip, setTip] = useState(false);
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [startedAt] = useState(() => Date.now());

  const result = useMemo(() => {
    const index = calls < 3000 ? 0 : calls <= 15000 ? 1 : 2;
    const plan = PLANS[index];
    const mult = overhead ? 1.25 : 1;
    const house = agents * salary * 12 * mult;
    const specCost = Math.max(1, Math.floor(agents / 5)) * salary * 12 * mult;
    const extra = Math.max(0, calls * 0.85 * aht - plan.mins);
    const save = house - (plan.fee * 12 + plan.act + extra * plan.over * 12 + specCost);
    const pct = save > 0 ? Math.round((save / house) * 100) : 0;
    return { index, plan, save, pct, missed: Math.round(calls * 0.3) };
  }, [agents, salary, calls, aht, overhead]);

  const summary = `${agents} agents · ${money(calls)} calls a month · ${preset >= 0 ? `${PRESETS[preset].label} · ` : ""}${
    result.save > 0 ? `projected saving AED ${money(result.save)} a year` : "estimate to be tailored"
  } · recommended: Alexi ${result.plan.name}`;

  function reset() {
    setPreset(BASE.preset);
    setAgents(BASE.agents);
    setSalary(BASE.salary);
    setCalls(BASE.calls);
    setAht(BASE.aht);
    setOverhead(BASE.overhead);
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (name.trim().length < 2 || !/^\S+@\S+\.\S+$/.test(email) || company.trim().length < 2) {
      setError("Please enter your name, a valid work email and your company.");
      return;
    }
    if (!/^[0-9+\-().\s]{6,40}$/.test(phone.trim())) {
      setError("Please enter a phone or WhatsApp number.");
      return;
    }
    const message = `${summary}${note.trim() ? `\n\n${note.trim()}` : ""}`;
    setSending(true);
    setError("");
    try {
      await submitDemoRequest(
        {
          name: name.trim(),
          company: company.trim(),
          email: email.trim(),
          phone: phone.trim(),
          productSlug: "alexi",
          message,
          intent: "demo",
        },
        { fax: readHoneypot(event.currentTarget), formStartedAt: startedAt },
      );
      setSent(true);
    } catch {
      setError("Unable to send your request right now. Please try again in a moment.");
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="alexi">
      <Seo
        path="/alexi/pricing"
        title="Alexi Pricing and ROI"
        description="Three Alexi plans for every business size, plus a calculator for the savings an AI Front Desk can unlock."
      />

      <section id="top" className="ax-hero" style={{ textAlign: "center", paddingBottom: 64 }}>
        <div className="ax-grid" />
        <div className="ax-glow ax-g1" />
        <div className="ax-glow ax-g2" />
        <div className="ax-wrap" style={{ position: "relative", display: "flex", flexDirection: "column", gap: 24, alignItems: "center" }}>
          <span className="ax-pill">
            <span className="ax-dot" />
            Alexi AI Call Center is live 24/7
          </span>
          <h1>
            Flexible <span className="ax-grad">Plan Tiers</span>
          </h1>
          <p className="ax-muted" style={{ maxWidth: "60ch", fontSize: "1.2rem" }}>
            Three plans built for every business size and industry — from growing SMEs to large enterprises scaling across the region.
          </p>
          <a className="ax-btn" href="#savings">
            See Your Value Unlocked
          </a>
        </div>
      </section>

      <section aria-label="Plans" className="ax-section" style={{ paddingTop: 8, paddingBottom: 28 }}>
        <div className="ax-wrap ax-plans">
          {PLANS.map((plan, index) => (
            <article key={plan.name} id={`plan-${index}`} className={index === result.index ? "ax-plan on" : "ax-plan"}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, minHeight: 48 }}>
                <span className="ax-ico" style={{ marginBottom: 0 }} aria-hidden="true">
                  {index + 1}
                </span>
                {index === result.index ? <span className="ax-badge">Your recommended fit</span> : null}
              </div>
              <h3 style={{ fontSize: "1.75rem" }}>{plan.name}</h3>
              <div style={{ borderBlock: "1px solid var(--ax-line)", padding: "20px 0" }}>
                <div className="ax-num ax-grad">{money(plan.mins)}</div>
                <div className="ax-muted" style={{ fontWeight: 600, marginTop: 4 }}>
                  Call Minutes / Month
                </div>
                <div className="ax-cap" aria-hidden="true">
                  <i className="lit" />
                  <i className={index > 0 ? "lit" : undefined} />
                  <i className={index > 1 ? "lit" : undefined} />
                </div>
              </div>
              <p style={{ minHeight: 55 }}>
                <span className="ax-k">Best For</span>
                {plan.best}
              </p>
              <div>
                <span className="ax-k" style={{ marginBottom: 12 }}>
                  Includes
                </span>
                <ul className="ax-list">
                  {plan.items.map((item) => (
                    <li key={item}>
                      <span aria-hidden="true" style={{ color: "var(--ax-ok)" }}>
                        ✓
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section aria-label="Go-live and support" className="ax-section" style={{ paddingTop: 28, paddingBottom: 80 }}>
        <div className="ax-wrap ax-promise">
          <div>
            <b aria-hidden="true">72h</b>
            <p>A customer goes live within 72 hours after ZillionxAI confirms in writing that everything on the readiness list has arrived.</p>
          </div>
          <div>
            <b aria-hidden="true">24/7</b>
            <p>24 hours a day, 7 days a week support – after Go-Live</p>
          </div>
        </div>
      </section>

      <section id="savings" className="ax-section" style={{ background: "linear-gradient(#0a0f1f, #0f1630 45%, #0a0f1f)" }}>
        <div className="ax-wrap" style={{ display: "flex", flexDirection: "column", gap: 36 }}>
          <div style={{ maxWidth: 820, marginInline: "auto", textAlign: "center", display: "flex", flexDirection: "column", gap: 16, alignItems: "center" }}>
            <h2>
              Value <span className="ax-grad">Unlocked</span>
            </h2>
            <h3>See the savings and measure the outcome Alexi can deliver for your business.</h3>
            <p className="ax-muted">
              Customers see ROI from week one, and the curve only gets steeper as AI Front Desk fully augments your customer management and helps your business grow.
            </p>
          </div>

          <div style={{ textAlign: "center" }}>
            <div className="ax-seg" role="group" aria-label="Industry presets">
              {PRESETS.map((item, index) => (
                <button
                  key={item.label}
                  type="button"
                  className="ax-tab"
                  aria-pressed={preset === index}
                  onClick={() => {
                    setPreset(index);
                    setCalls(item.calls);
                    setAht(item.aht);
                  }}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="ax-studio">
            <div className="ax-side">
              <h3>Your call operation</h3>
              <label style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <span className="ax-muted" style={{ fontSize: "0.94rem" }}>
                  Current Human Call Agents
                </span>
                <span className="ax-val">{agents}</span>
                <input type="range" min={1} max={25} step={1} value={agents} onChange={(event) => { setAgents(Number(event.target.value)); setPreset(-1); }} />
                <span className="ax-ends">
                  <span>1</span>
                  <span>25</span>
                </span>
              </label>
              <label style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <span className="ax-muted" style={{ fontSize: "0.94rem" }}>
                  Average Monthly Salary per Bilingual Agent
                </span>
                <span className="ax-val">AED {money(salary)}</span>
                <input type="range" min={4500} max={12000} step={100} value={salary} onChange={(event) => setSalary(Number(event.target.value))} />
                <span className="ax-ends">
                  <span>AED 4,500</span>
                  <span>AED 12,000</span>
                </span>
              </label>
              <label style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <span className="ax-muted" style={{ fontSize: "0.94rem" }}>
                  Monthly Inbound & Outbound Call Volume
                </span>
                <span className="ax-val">{money(calls)} calls/mo</span>
                <input type="range" min={1000} max={30000} step={500} value={calls} onChange={(event) => { setCalls(Number(event.target.value)); setPreset(-1); }} />
                <span className="ax-ends">
                  <span>1,000</span>
                  <span>30,000</span>
                </span>
              </label>
              <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 12, borderTop: "1px solid var(--ax-line)", paddingTop: 18 }}>
                <button type="button" role="switch" className="ax-switch" aria-checked={overhead} aria-label="Include UAE Overhead Costs (+25%)" onClick={() => setOverhead((value) => !value)}>
                  <i />
                </button>
                <span style={{ fontWeight: 600, lineHeight: 1.35 }}>Include UAE Overhead Costs (+25%)</span>
                <button type="button" className="ax-info" aria-label="What UAE overhead costs include" aria-expanded={tip} onClick={() => setTip((value) => !value)}>
                  i
                </button>
                {tip ? (
                  <div role="tooltip" className="ax-tip">
                    Includes UAE employment visas, medical insurance, Emirates ID, gratuity accrual, and office desk space (avg. AED 7,500–11,000/mo for 5 staff).
                  </div>
                ) : null}
              </div>
              <button type="button" onClick={reset} style={{ alignSelf: "flex-start", minHeight: 44, background: "none", border: 0, padding: 0, color: "#b6bdff", textDecoration: "underline", font: "inherit", fontSize: "0.92rem", cursor: "pointer" }}>
                Reset to 5-Agent UAE Benchmark
              </button>
            </div>

            <div className="ax-side ax-result">
              <div aria-live="polite" style={{ display: "flex", flexDirection: "column", gap: 22 }}>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <span className="ax-muted">Estimated Net Annual Savings</span>
                  {result.save > 0 ? (
                    <div>
                      <span style={{ font: "700 clamp(2.8rem, 6vw, 4.6rem)/1.05 'Bricolage Grotesque', sans-serif", letterSpacing: "-0.035em" }}>
                        <span style={{ fontSize: "0.42em", letterSpacing: 0, color: "#b6bdff" }}>AED </span>
                        {money(result.save)}
                      </span>{" "}
                      <span className="ax-muted">/ year</span>
                    </div>
                  ) : (
                    <>
                      <h3 style={{ fontSize: "2rem" }}>No direct cost saving at these inputs</h3>
                      <p className="ax-muted" style={{ fontSize: "0.95rem" }}>
                        Alexi can still add 24/7 coverage. Submit the discovery form and we’ll tailor an estimate.
                      </p>
                    </>
                  )}
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 22 }}>
                  <div className="ax-ring" style={{ background: `conic-gradient(#5fe3b0 ${result.pct}%, rgba(255,255,255,.1) 0)` }}>
                    <span>
                      <strong>{result.save > 0 ? `${result.pct}%` : "—"}</strong>
                      Cost Reduction
                    </span>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 10, alignItems: "flex-start" }}>
                    <span className="ax-pill" style={{ color: "#eef1fb" }}>
                      <span className="ax-dot" />
                      Live within 72 hours
                    </span>
                    <span className="ax-muted" style={{ fontSize: "0.84rem" }}>
                      An estimate based on your inputs, not a guarantee.
                    </span>
                  </div>
                </div>
              </div>
              <div className="ax-tiles">
                <div className="ax-tile">
                  <span className="ax-ico" style={{ marginBottom: 0 }}>◷</span>
                  <div>
                    <span className="ax-muted">Coverage Expansion</span>
                    <strong>3× Longer</strong>
                    <span className="ax-muted">24/7 after-hours and weekend capture</span>
                  </div>
                </div>
                <div className="ax-tile">
                  <span className="ax-ico" style={{ marginBottom: 0 }}>☎</span>
                  <div>
                    <span className="ax-muted">Recovered Missed Calls</span>
                    <strong>~{money(result.missed)} / mo</strong>
                    <span className="ax-muted">Estimated</span>
                  </div>
                </div>
                <div className="ax-tile">
                  <span className="ax-ico" style={{ marginBottom: 0 }}>✓</span>
                  <div>
                    <span className="ax-muted">Recommended Plan</span>
                    <strong>Alexi {result.plan.name}</strong>
                    <a href={`#plan-${result.index}`} style={{ color: "#b6bdff", textDecoration: "underline" }}>
                      See this plan
                    </a>
                  </div>
                </div>
              </div>
              <button type="button" className="ax-btn ax-btn-primary" style={{ minHeight: 58 }} onClick={() => { setOpen(true); setSent(false); setError(""); }}>
                Submit your discovery form to unlock a personalized walkthrough
              </button>
            </div>
          </div>
        </div>
      </section>

      {open ? (
        <div className="ax-modal">
          <div role="dialog" aria-modal="true" aria-label="Discovery form" className="ax-studio ax-side ax-dialog">
            {sent ? (
              <>
                <h3>Thank you</h3>
                <p>Your growth is our commitment. We’re excited to be part of your journey! A ZillionxAI executive will contact you shortly through an email invite.</p>
                <button type="button" className="ax-btn ax-btn-primary" style={{ alignSelf: "flex-start" }} onClick={() => setOpen(false)}>
                  Close
                </button>
              </>
            ) : (
              <form className="ax-form" onSubmit={onSubmit} noValidate>
                <h3>Discovery form</h3>
                <div className="ax-summary">{summary}</div>
                <div aria-hidden="true" className="sr-only">
                  <label htmlFor="roi-fax">Fax</label>
                  <input id="roi-fax" name="fax" tabIndex={-1} autoComplete="off" defaultValue="" />
                </div>
                <label className="ax-field">
                  Full name
                  <input type="text" autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} />
                </label>
                <label className="ax-field">
                  Work email
                  <input type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} />
                </label>
                <label className="ax-field">
                  Company
                  <input type="text" autoComplete="organization" value={company} onChange={(event) => setCompany(event.target.value)} />
                </label>
                <label className="ax-field">
                  Phone / WhatsApp
                  <input type="tel" autoComplete="tel" value={phone} onChange={(event) => setPhone(event.target.value)} />
                </label>
                <label className="ax-field">
                  Tell us about your call volume or goals
                  <textarea rows={3} value={note} onChange={(event) => setNote(event.target.value)} />
                </label>
                {error ? (
                  <span role="alert" style={{ color: "#ffb86b", fontSize: "0.9rem" }}>
                    {error}
                  </span>
                ) : null}
                <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                  <button type="submit" className="ax-btn ax-btn-primary" disabled={sending}>
                    {sending ? "Sending…" : "Submit"}
                  </button>
                  <button type="button" className="ax-btn" onClick={() => setOpen(false)}>
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
