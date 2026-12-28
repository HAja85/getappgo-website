import { useEffect, useState, type FormEvent } from "react";
import { Link } from "react-router";
import { Seo } from "@/components/seo/Seo";
import { readHoneypot, submitDemoRequest } from "@/lib/leads/submit";
import "@/styles/alexi.css";

const DRIVE_VIDEO_ID = "1hIoGVu6g5LukzBYwyLCUmoJBpUezmKiP";
const DRIVE_PREVIEW = `https://drive.google.com/file/d/${DRIVE_VIDEO_ID}/preview`;

const PLATFORMS = [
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
] as const;

const WHY_ALEXI = [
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
] as const;

const emptyLead = { name: "", company: "", email: "", phone: "", intent: "demo" as "demo" | "expert", message: "" };

const PRODUCT_VIDEO_SIDEBAR = {
  title: "One AI Call Center. Every conversation covered.",
  body: "Replace missed calls, voicemail and hold queues with an AI Call Center that talks like your best team member and works every hour of the day.",
  points: [
    "Answers instantly, at any volume",
    "Outbound campaigns and smart routing",
    "Warm handoff with transcript and summary",
  ],
} as const;

function DriveVideoFrame() {
  return (
    <iframe
      title="Alexi AI Call Center video"
      src={DRIVE_PREVIEW}
      allow="autoplay; encrypted-media"
      referrerPolicy="no-referrer"
      sandbox="allow-scripts allow-same-origin allow-presentation"
    />
  );
}

function ProductVideo() {
  const [play, setPlay] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    if (!expanded) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setExpanded(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [expanded]);

  const showTheater = expanded && play;

  return (
    <div
      className={`ax-video-stage${showTheater ? " ax-video-stage--expanded" : ""}`}
      role={showTheater ? "dialog" : undefined}
      aria-modal={showTheater ? true : undefined}
      aria-label={showTheater ? "Video player" : undefined}
    >
      <div className="ax-video-theater-grid">
        <div className={`ax-video${play ? " ax-video--playing" : ""}`}>
          {play ? (
            <>
              <DriveVideoFrame />
              <PlayInPageHint />
              <button
                type="button"
                className="ax-video-tool ax-video-tool-enlarge"
                aria-expanded={expanded}
                aria-label={expanded ? "Exit enlarged video" : "Enlarge video"}
                onClick={() => setExpanded((current) => !current)}
              >
                {expanded ? "Shrink" : "Enlarge"}
              </button>
            </>
          ) : (
            <button type="button" className="ax-video-play" onClick={() => setPlay(true)}>
              <span className="ax-video-icon" aria-hidden="true">
                ▶
              </span>
              <span>Play video</span>
            </button>
          )}
        </div>
        {showTheater ? (
          <aside className="ax-video-theater-side">
            <p className="ax-k">Product overview</p>
            <h2>{PRODUCT_VIDEO_SIDEBAR.title}</h2>
            <p>{PRODUCT_VIDEO_SIDEBAR.body}</p>
            <ul>
              {PRODUCT_VIDEO_SIDEBAR.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <a className="ax-btn" href="#product" onClick={() => setExpanded(false)}>
              Explore features
            </a>
          </aside>
        ) : null}
      </div>
    </div>
  );
}

function PlayInPageHint() {
  return (
    <p className="ax-video-hint" aria-live="polite">
      Plays here — does not open Google Drive
    </p>
  );
}

export function AlexiPage() {
  const [tab, setTab] = useState(0);
  const [lead, setLead] = useState(emptyLead);
  const [note, setNote] = useState("");
  const [noteTone, setNoteTone] = useState<"ok" | "warn">("ok");
  const [sending, setSending] = useState(false);
  const [startedAt] = useState(() => Date.now());

  function preset(intent: "demo" | "expert") {
    setLead((current) => ({ ...current, intent }));
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const emailOk = /^\S+@\S+\.\S+$/.test(lead.email);
    if (lead.name.trim().length < 2 || !emailOk || lead.company.trim().length < 2) {
      setNoteTone("warn");
      setNote("Please add your name, company and a valid work email.");
      return;
    }
    if (!/^[0-9+\-().\s]{6,40}$/.test(lead.phone.trim())) {
      setNoteTone("warn");
      setNote("Please add a phone number so the team can reach you.");
      return;
    }
    if (lead.message.trim().length < 8) {
      setNoteTone("warn");
      setNote("Please add a short note about your call volume or goals.");
      return;
    }
    setSending(true);
    setNote("");
    try {
      await submitDemoRequest(
        {
          name: lead.name.trim(),
          company: lead.company.trim(),
          email: lead.email.trim(),
          phone: lead.phone.trim(),
          productSlug: "alexi",
          message: lead.message.trim(),
          intent: lead.intent,
        },
        { fax: readHoneypot(event.currentTarget), formStartedAt: startedAt },
      );
      setNoteTone("ok");
      setNote("Request received. A ZillionxAI specialist will contact you shortly.");
      setLead(emptyLead);
    } catch {
      setNoteTone("warn");
      setNote("Unable to send your request right now. Please try again in a moment.");
    } finally {
      setSending(false);
    }
  }

  const platform = PLATFORMS[tab];

  return (
    <div className="alexi">
      <Seo
        path="/"
        title="Alexi | AI Front Desk and Call Center"
        description="Alexi's AI Call Center answers, qualifies, books and follows up on every call, around the clock, and hands off to your team when it matters."
      />

      <section className="ax-hero">
        <div className="ax-glow ax-g1" />
        <div className="ax-glow ax-g2" />
        <div className="ax-grid" />
        <div className="ax-wrap ax-hero-grid">
          <div>
            <div className="ax-pill">
              <span className="ax-dot" />
              AI FRONT DESK & CALL CENTER • POWERED BY ZILLIONXAI
            </div>
            <h1 className="ax-hero-points" style={{ marginTop: 26 }}>
              <span>Answers</span>
              <span>Understands</span>
              <span>Acts</span>
              <span>Follows Through</span>
            </h1>
            <p className="ax-lead">
              Meet Alexi—Your AI front desk and AI call center. Answer inbound calls, follow up on leads, book appointments, qualify customers, and connect every conversation to your business systems. Available 24/7 and fluent in Arabic, English, and your preferred languages.
            </p>
            <div className="ax-cta-row">
              <button type="button" className="ax-btn ax-btn-primary" onClick={() => preset("demo")}>
                Book a Live Demo and Live Test
              </button>
            </div>
            <div className="ax-assure">
              <span>Hosted on Azure UAE North - UAE PDPL, DIFC & ADGM Compliant</span>
              <span>Native e& / du & Bring Your Own SIP Ready</span>
              <span>Live in 4 Days</span>
            </div>
          </div>

          <ProductVideo />
        </div>
      </section>

      <div className="ax-strip">
        <div className="ax-wrap">
          <span>Inbound calls</span>
          <span>Outbound campaigns</span>
          <span>Appointment booking</span>
          <span>Lead qualification</span>
          <span>Live human handoff</span>
        </div>
      </div>

      <section id="product" className="ax-section">
        <div className="ax-wrap">
          <div className="ax-head">
            <h2>One AI Call Center. Every conversation covered.</h2>
            <p>Replace missed calls, voicemail and hold queues with an AI Call Center that talks like your best team member and works every hour of the day.</p>
          </div>
          <div className="ax-cards">
            <article className="ax-card ax-card-wide">
              <div>
                <div className="ax-ico" aria-hidden="true">☎</div>
                <h3>Inbound call handling</h3>
                <p>Alexi answers on the first ring, understands why the person is calling, and resolves it or routes it. Questions, bookings, order status and after-hours coverage are handled without a queue.</p>
              </div>
              <div className="ax-assure" style={{ flexDirection: "column", margin: 0 }}>
                <span>Answers instantly, at any volume</span>
                <span>Remembers context within the call</span>
                <span>Never puts anyone on hold</span>
              </div>
            </article>
            <article className="ax-card">
              <div className="ax-ico" aria-hidden="true">↗</div>
              <h3>Outbound campaigns</h3>
              <p>Follow up new leads, confirm appointments, chase renewals and collect feedback, all in a natural voice and on your schedule.</p>
            </article>
            <article className="ax-card">
              <div className="ax-ico" aria-hidden="true">⇄</div>
              <h3>Smart routing</h3>
              <p>Send each caller to the right team, using intent, urgency and the customer's history.</p>
            </article>
            <article className="ax-card">
              <div className="ax-ico" aria-hidden="true">☺</div>
              <h3>Warm human handoff</h3>
              <p>When it's time for a person, your agent gets a summary and the transcript before they say hello.</p>
            </article>
            <article className="ax-card">
              <div className="ax-ico" aria-hidden="true">◎</div>
              <h3>Multilingual by default</h3>
              <p>Serve callers in their own language, with the same knowledge and tone in each.</p>
            </article>
            <article className="ax-card">
              <div className="ax-ico" aria-hidden="true">▤</div>
              <h3>Call intelligence</h3>
              <p>Transcripts, summaries, outcomes and sentiment for every call, ready to review or export.</p>
            </article>
          </div>
        </div>
      </section>

      <section id="platform" className="ax-section">
        <div className="ax-wrap">
          <div className="ax-head">
            <h2>The full platform behind your AI Call Center</h2>
            <p>Everything you need to build, run and improve your calls, in one place.</p>
          </div>
          <div className="ax-tabs" role="tablist" aria-label="Platform features">
            {PLATFORMS.map((item, index) => (
              <button
                key={item.id}
                type="button"
                className="ax-tab"
                role="tab"
                id={`t-${item.id}`}
                aria-controls={`p-${item.id}`}
                aria-selected={index === tab}
                onClick={() => setTab(index)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="ax-panel" role="tabpanel" id={`p-${platform.id}`} aria-labelledby={`t-${platform.id}`}>
            <div>
              <h3>{platform.title}</h3>
              <p>{platform.body}</p>
              <ul>
                {platform.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
            <div className="ax-mock">
              <small>Sample view</small>
              {"meters" in platform
                ? platform.meters.map(([label, width]) => (
                    <div key={label} className="ax-mrow">
                      <b>{label}</b>
                      <span className="ax-meter">
                        <i style={{ width }} />
                      </span>
                    </div>
                  ))
                : platform.rows.map(([title, detail, mark]) => (
                    <div key={title} className="ax-mrow">
                      <b>{title}</b>
                      <span>{detail}</span>
                      {mark === "Take over" ? <span className="ax-take">Take over</span> : mark ? <em>{mark}</em> : null}
                    </div>
                  ))}
            </div>
          </div>
        </div>
      </section>

      <section id="how" className="ax-section" style={{ background: "linear-gradient(var(--ax-bg), var(--ax-bg2) 50%, var(--ax-bg))" }}>
        <div className="ax-wrap">
          <div className="ax-head">
            <h2>Live in three steps</h2>
            <p>Our team sets up and tunes your AI Call Center with you, so you're taking real calls quickly.</p>
          </div>
          <div className="ax-steps">
            <div className="ax-step">
              <div className="n">1</div>
              <h3>Teach Alexi your business</h3>
              <p>Share your services, policies, FAQs and call scripts. Alexi learns your tone and the answers your callers need.</p>
            </div>
            <div className="ax-step">
              <div className="n">2</div>
              <h3>Connect your tools</h3>
              <p>Link your phone numbers, calendar and CRM so Alexi can book, look up and update records during the call.</p>
            </div>
            <div className="ax-step">
              <div className="n">3</div>
              <h3>Go live and improve</h3>
              <p>Start with a pilot line, review real conversations, then scale to every call as your confidence grows.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="use-cases" className="ax-section">
        <div className="ax-wrap">
          <div className="ax-head">
            <h2>Built for teams that live on the phone</h2>
          </div>
          <div className="ax-uses">
            {[
              ["Healthcare and clinics", "Booking, reminders, rescheduling and after-hours triage handoff."],
              ["Real estate", "Qualify inquiries, schedule viewings and follow up on every lead."],
              ["Home services", "Capture jobs, dispatch requests and quote callbacks around the clock."],
              ["Retail and hospitality", "Reservations, order questions and store information without the queue."],
              ["Financial services", "Appointment setting, payment reminders and secure call routing."],
              ["Education", "Admissions questions, campus tours and enrollment follow-up."],
              ["Logistics", "Delivery status, rescheduling and driver-to-customer coordination."],
              ["Support desks", "Tier-one resolution, with complex cases passed on with full context."],
            ].map(([title, body]) => (
              <div key={title} className="ax-use">
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="case-studies" className="ax-section" style={{ paddingTop: 0 }}>
        <div className="ax-wrap">
          <div className="ax-head">
            <h2>Where teams start with Alexi</h2>
            <p>Three common first projects. Most teams begin with one line or campaign, then expand.</p>
          </div>
          <div className="ax-cards">
            <article className="ax-card">
              <h3>Order confirmation calls</h3>
              <p>Alexi calls each customer to confirm details and delivery windows, logs the result in your order system and flags problems for your team.</p>
            </article>
            <article className="ax-card">
              <h3>Instant lead follow-up</h3>
              <p>New enquiry comes in, Alexi calls within moments, qualifies the lead and books time with the right salesperson.</p>
            </article>
            <article className="ax-card">
              <h3>After-hours reception</h3>
              <p>Nights, weekends and holidays are covered. Callers get answers or bookings, and urgent cases reach your on-call team.</p>
            </article>
          </div>
        </div>
      </section>

      <section id="why-alexi" className="ax-section" style={{ background: "var(--ax-bg2)" }}>
        <div className="ax-wrap">
          <div className="ax-head">
            <h2>
              Why Alexi: <span className="ax-grad">Competitive Edge</span>
            </h2>
            <p>An AI front desk and call center that covers the work a traditional desk drops after hours, and keeps your team in the conversation when a person is needed.</p>
          </div>
          <div className="ax-edge">
            <div className="ax-why">
              {WHY_ALEXI.map((group) => (
                <article key={group.title} className="ax-card">
                  <h3>{group.title}</h3>
                  <ul>
                    {group.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            <div className="ax-card" style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <p className="ax-k">From ZillionxAI</p>
              <h3 style={{ fontSize: "1.7rem" }}>Every conversation covered, then handed on with context.</h3>
              <p>Alexi is ZillionxAI's AI Front Desk and Call Center. It answers, qualifies, books and follows up, then passes the call to your team with the transcript already written.</p>
              <Link className="ax-btn ax-btn-primary" to="/alexi/pricing" style={{ alignSelf: "flex-start" }}>
                See pricing and ROI
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="integrations" className="ax-section">
        <div className="ax-wrap ax-split">
          <div>
            <h2>Fits the stack you already run</h2>
            <p>Alexi connects to your phone system, calendar and CRM, so every call ends with the right record updated and nothing to re-key.</p>
            <button type="button" className="ax-btn ax-btn-primary" onClick={() => preset("demo")}>
              Book a Demo
            </button>
          </div>
          <div className="ax-int">
            {["Phone and SIP lines", "Google Calendar", "Outlook", "Salesforce", "HubSpot", "Zoho", "Slack", "SMS and WhatsApp", "Webhooks and API"].map((name) => (
              <span key={name} className="ax-chip">
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="ax-section" id="contact" style={{ paddingTop: 0 }}>
        <div className="ax-wrap">
          <div className="ax-cta-box">
            <div>
              <h2>See the AI Call Center take a call</h2>
              <p>Book a demo and we'll show Alexi handling your real scenarios. Prefer to chat first? Choose Talk to Alexi and we'll be in touch.</p>
            </div>
            <form className="ax-form" onSubmit={onSubmit} noValidate>
              <div aria-hidden="true" className="sr-only">
                <label htmlFor="ax-fax">Fax</label>
                <input id="ax-fax" name="fax" tabIndex={-1} autoComplete="off" defaultValue="" />
              </div>
              <div className="ax-two">
                <input name="name" placeholder="Full name" autoComplete="name" aria-label="Full name" value={lead.name} onChange={(event) => setLead({ ...lead, name: event.target.value })} required />
                <input name="company" placeholder="Company" autoComplete="organization" aria-label="Company" value={lead.company} onChange={(event) => setLead({ ...lead, company: event.target.value })} required />
              </div>
              <input name="email" type="email" placeholder="Work email" autoComplete="email" aria-label="Work email" value={lead.email} onChange={(event) => setLead({ ...lead, email: event.target.value })} required />
              <input name="phone" type="tel" placeholder="Phone" autoComplete="tel" aria-label="Phone" value={lead.phone} onChange={(event) => setLead({ ...lead, phone: event.target.value })} required />
              <select aria-label="What would you like to do?" value={lead.intent} onChange={(event) => setLead({ ...lead, intent: event.target.value as "demo" | "expert" })}>
                <option value="demo">Book a Demo</option>
                <option value="expert">Talk to Alexi</option>
              </select>
              <textarea rows={3} placeholder="Tell us about your call volume or goals" aria-label="Message" value={lead.message} onChange={(event) => setLead({ ...lead, message: event.target.value })} />
              <button className="ax-btn ax-btn-primary" type="submit" disabled={sending}>
                {sending ? "Sending…" : "Send request"}
              </button>
              <p className="ax-note" role="status" style={noteTone === "warn" ? { color: "#ffb86b" } : undefined}>
                {note}
              </p>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
