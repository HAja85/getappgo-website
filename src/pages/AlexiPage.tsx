import { useEffect, useState, type FormEvent } from "react";
import { Link } from "react-router";
import { Seo } from "@/components/seo/Seo";
import { alexiHome } from "@/content/alexi-copy";
import { useLanguage } from "@/i18n/LanguageProvider";
import { readHoneypot, submitDemoRequest } from "@/lib/leads/submit";
import "@/styles/alexi.css";

const DRIVE_VIDEO_ID = {
  en: "1hIoGVu6g5LukzBYwyLCUmoJBpUezmKiP",
  ar: "1DTNtqjymtbJkQsSk25uwXmZPB4pIuiqw",
} as const;

const emptyLead = { name: "", company: "", email: "", phone: "", intent: "demo" as "demo" | "expert", message: "" };

function DriveVideoFrame({ title, videoId }: { title: string; videoId: string }) {
  return (
    <iframe
      title={title}
      src={`https://drive.google.com/file/d/${videoId}/preview`}
      allow="autoplay; encrypted-media"
      referrerPolicy="no-referrer"
      sandbox="allow-scripts allow-same-origin allow-presentation"
    />
  );
}

function ProductVideo() {
  const { lang } = useLanguage();
  const copy = alexiHome[lang];
  const [play, setPlay] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const videoId = DRIVE_VIDEO_ID[lang];

  useEffect(() => {
    setPlay(false);
    setExpanded(false);
  }, [lang]);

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
    <div className="ax-video-block">
      <h2 className="ax-video-heading">{copy.videoHeading}</h2>
      <div
        className={`ax-video-stage${showTheater ? " ax-video-stage--expanded" : ""}`}
        role={showTheater ? "dialog" : undefined}
        aria-modal={showTheater ? true : undefined}
        aria-label={showTheater ? copy.videoPlayer : undefined}
      >
        <div className="ax-video-theater-grid">
          <div className={`ax-video${play ? " ax-video--playing" : ""}`}>
            {play ? (
              <>
                <DriveVideoFrame key={videoId} title={copy.videoHeading} videoId={videoId} />
                <button
                  type="button"
                  className="ax-video-tool ax-video-tool-enlarge"
                  aria-expanded={expanded}
                  aria-label={expanded ? copy.exitEnlarged : copy.enlargeVideo}
                  onClick={() => setExpanded((current) => !current)}
                >
                  {expanded ? copy.shrink : copy.enlarge}
                </button>
              </>
            ) : (
              <button type="button" className="ax-video-play" onClick={() => setPlay(true)}>
                <span className="ax-video-icon" aria-hidden="true">
                  ▶
                </span>
                <span>{copy.playVideo}</span>
              </button>
            )}
          </div>
          {showTheater ? (
            <aside className="ax-video-theater-side">
              <p className="ax-k">{copy.productOverview}</p>
              <h2>{copy.videoSidebar.title}</h2>
              <p>{copy.videoSidebar.body}</p>
              <ul>
                {copy.videoSidebar.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <a className="ax-btn" href="#product" onClick={() => setExpanded(false)}>
                {copy.exploreFeatures}
              </a>
            </aside>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export function AlexiPage() {
  const { lang } = useLanguage();
  const copy = alexiHome[lang];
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
      setNote(copy.errors.details);
      return;
    }
    if (!/^[0-9+\-().\s]{6,40}$/.test(lead.phone.trim())) {
      setNoteTone("warn");
      setNote(copy.errors.phone);
      return;
    }
    if (lead.message.trim().length < 8) {
      setNoteTone("warn");
      setNote(copy.errors.message);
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
      setNote(copy.success);
      setLead(emptyLead);
    } catch {
      setNoteTone("warn");
      setNote(copy.errors.send);
    } finally {
      setSending(false);
    }
  }

  const platform = copy.platforms[tab];

  return (
    <div className="alexi">
      <Seo path="/" title={copy.seoTitle} description={copy.seoDescription} />

      <section className="ax-hero">
        <div className="ax-glow ax-g1" />
        <div className="ax-glow ax-g2" />
        <div className="ax-grid" />
        <div className="ax-wrap ax-hero-grid">
          <div>
            <div className="ax-pill">
              <span className="ax-dot" />
              {copy.pill}
            </div>
            <h1 className="ax-hero-points" style={{ marginTop: 26 }}>
              {copy.heroPoints.map((point) => (
                <span key={point}>{point}</span>
              ))}
            </h1>
            <p className="ax-lead">{copy.lead}</p>
            <div className="ax-cta-row">
              <button type="button" className="ax-btn ax-btn-primary" onClick={() => preset("demo")}>
                {copy.heroCta}
              </button>
            </div>
          </div>

          <ProductVideo />
        </div>
      </section>

      <div className="ax-strip">
        <div className="ax-wrap">
          {copy.chips.map((chip) => (
            <span key={chip}>{chip}</span>
          ))}
        </div>
      </div>

      <section id="product" className="ax-section">
        <div className="ax-wrap">
          <div className="ax-head">
            <h2>{copy.coverageTitle}</h2>
            <p>{copy.coverageBody}</p>
          </div>
          <div className="ax-cards">
            <article className="ax-card ax-card-wide">
              <div>
                <div className="ax-ico" aria-hidden="true">☎</div>
                <h3>{copy.inbound.title}</h3>
                <p>{copy.inbound.body}</p>
              </div>
              <div className="ax-assure" style={{ flexDirection: "column", margin: 0 }}>
                {copy.inbound.points.map((point) => (
                  <span key={point}>{point}</span>
                ))}
              </div>
            </article>
            {copy.cards.map((card, index) => (
              <article key={card.title} className="ax-card">
                <div className="ax-ico" aria-hidden="true">{["↗", "⇄", "☺", "◎", "▤"][index]}</div>
                <h3>{card.title}</h3>
                <p>{card.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="platform" className="ax-section">
        <div className="ax-wrap">
          <div className="ax-head">
            <h2>{copy.platformTitle}</h2>
            <p>{copy.platformBody}</p>
          </div>
          <div className="ax-tabs" role="tablist" aria-label={copy.platformTabs}>
            {copy.platforms.map((item, index) => (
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
              <small>{copy.sampleView}</small>
              {platform.meters
                ? platform.meters.map(([label, width]) => (
                    <div key={label} className="ax-mrow">
                      <b>{label}</b>
                      <span className="ax-meter">
                        <i style={{ width }} />
                      </span>
                    </div>
                  ))
                : platform.rows?.map(([title, detail, mark]) => (
                    <div key={title} className="ax-mrow">
                      <b>{title}</b>
                      <span>{detail}</span>
                      {mark === copy.takeOver ? <span className="ax-take">{copy.takeOver}</span> : mark ? <em>{mark}</em> : null}
                    </div>
                  ))}
            </div>
          </div>
        </div>
      </section>

      <section id="how" className="ax-section" style={{ background: "linear-gradient(var(--ax-bg), var(--ax-bg2) 50%, var(--ax-bg))" }}>
        <div className="ax-wrap">
          <div className="ax-head">
            <h2>{copy.howTitle}</h2>
            <p>{copy.howBody}</p>
          </div>
          <div className="ax-steps">
            {copy.steps.map((step, index) => (
              <div key={step.title} className="ax-step">
                <div className="n">{index + 1}</div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            ))}
          </div>
          <div className="ax-how-follow">
            <h3>{copy.followTitle}</h3>
            <p>{copy.followBody}</p>
            <p>{copy.followSupport}</p>
          </div>
        </div>
      </section>

      <section id="use-cases" className="ax-section">
        <div className="ax-wrap">
          <div className="ax-head">
            <h2>{copy.useCasesTitle}</h2>
          </div>
          <div className="ax-uses">
            {copy.useCases.map(([title, body]) => (
              <div key={title} className="ax-use">
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="why-alexi" className="ax-section" style={{ background: "var(--ax-bg2)" }}>
        <div className="ax-wrap">
          <div className="ax-head">
            <h2>
              {copy.whyTitle} <span className="ax-grad">{copy.whyAccent}</span>
            </h2>
            <p>{copy.whyBody}</p>
          </div>
          <div className="ax-edge">
            <div className="ax-why">
              {copy.why.map((group) => (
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
              <p className="ax-k">{copy.fromBrand}</p>
              <h3 style={{ fontSize: "1.7rem" }}>{copy.whyCardTitle}</h3>
              <p>{copy.whyCardBody}</p>
              <Link className="ax-btn ax-btn-primary" to="/alexi/pricing" style={{ alignSelf: "flex-start" }}>
                {copy.seePricing}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="integrations" className="ax-section">
        <div className="ax-wrap ax-split">
          <div>
            <h2>{copy.integrationsTitle}</h2>
            <p>{copy.integrationsBody}</p>
            <button type="button" className="ax-btn ax-btn-primary" onClick={() => preset("demo")}>
              {copy.bookDemo}
            </button>
          </div>
          <div className="ax-int">
            {copy.integrations.map((name) => (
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
              <h2>{copy.contactTitle}</h2>
              <p>{copy.contactBody}</p>
            </div>
            <form className="ax-form" onSubmit={onSubmit} noValidate>
              <div aria-hidden="true" className="sr-only">
                <label htmlFor="ax-fax">{copy.form.fax}</label>
                <input id="ax-fax" name="fax" tabIndex={-1} autoComplete="off" defaultValue="" />
              </div>
              <div className="ax-two">
                <input name="name" placeholder={copy.form.name} autoComplete="name" aria-label={copy.form.name} value={lead.name} onChange={(event) => setLead({ ...lead, name: event.target.value })} required />
                <input name="company" placeholder={copy.form.company} autoComplete="organization" aria-label={copy.form.company} value={lead.company} onChange={(event) => setLead({ ...lead, company: event.target.value })} required />
              </div>
              <input name="email" type="email" placeholder={copy.form.email} autoComplete="email" aria-label={copy.form.email} value={lead.email} onChange={(event) => setLead({ ...lead, email: event.target.value })} required />
              <input name="phone" type="tel" placeholder={copy.form.phone} autoComplete="tel" aria-label={copy.form.phone} value={lead.phone} onChange={(event) => setLead({ ...lead, phone: event.target.value })} required />
              <select aria-label={copy.form.intent} value={lead.intent} onChange={(event) => setLead({ ...lead, intent: event.target.value as "demo" | "expert" })}>
                <option value="demo">{copy.form.demo}</option>
                <option value="expert">{copy.form.expert}</option>
              </select>
              <textarea rows={3} placeholder={copy.form.message} aria-label={copy.form.message} value={lead.message} onChange={(event) => setLead({ ...lead, message: event.target.value })} />
              <button className="ax-btn ax-btn-primary" type="submit" disabled={sending}>
                {sending ? copy.form.sending : copy.form.send}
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
