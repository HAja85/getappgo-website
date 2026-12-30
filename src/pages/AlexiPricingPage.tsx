import { useMemo, useState } from "react";
import { DiscoveryQuestionnaire } from "@/components/alexi/DiscoveryQuestionnaire";
import { Seo } from "@/components/seo/Seo";
import { alexiPricing } from "@/content/alexi-copy";
import { useLanguage } from "@/i18n/LanguageProvider";
import "@/styles/alexi.css";

const BASE = { preset: -1, agents: 5, salary: 7500, calls: 8000, aht: 1.5, overhead: true };

function money(value: number) {
  return Math.round(value).toLocaleString("en-US");
}

export function AlexiPricingPage() {
  const { lang } = useLanguage();
  const copy = alexiPricing[lang];
  const plans = copy.plans;
  const [preset, setPreset] = useState(BASE.preset);
  const [agents, setAgents] = useState(BASE.agents);
  const [salary, setSalary] = useState(BASE.salary);
  const [calls, setCalls] = useState(BASE.calls);
  const [aht, setAht] = useState(BASE.aht);
  const [overhead, setOverhead] = useState(BASE.overhead);
  const [tip, setTip] = useState(false);
  const [open, setOpen] = useState(false);

  const result = useMemo(() => {
    const index = calls < 3000 ? 0 : calls <= 15000 ? 1 : 2;
    const plan = plans[index];
    const mult = overhead ? 1.25 : 1;
    const house = agents * salary * 12 * mult;
    const specCost = Math.max(1, Math.floor(agents / 5)) * salary * 12 * mult;
    const extra = Math.max(0, calls * 0.85 * aht - plan.mins);
    const save = house - (plan.fee * 12 + plan.act + extra * plan.over * 12 + specCost);
    const pct = save > 0 ? Math.round((save / house) * 100) : 0;
    return { index, plan, save, pct, missed: Math.round(calls * 0.3) };
  }, [agents, salary, calls, aht, overhead, plans]);

  const quote = {
    saving: result.save > 0 ? `AED ${money(result.save)}` : copy.tailored,
    volume: copy.quoteVolume.replace("{agents}", String(agents)).replace("{calls}", money(calls)),
    plan: `Alexi ${result.plan.name}`,
  };

  function reset() {
    setPreset(BASE.preset);
    setAgents(BASE.agents);
    setSalary(BASE.salary);
    setCalls(BASE.calls);
    setAht(BASE.aht);
    setOverhead(BASE.overhead);
  }

  return (
    <div className="alexi">
      <Seo path="/alexi/pricing" title={copy.seoTitle} description={copy.seoDescription} />

      <section id="top" className="ax-hero" style={{ textAlign: "center", paddingBottom: 64 }}>
        <div className="ax-grid" />
        <div className="ax-glow ax-g1" />
        <div className="ax-glow ax-g2" />
        <div className="ax-wrap" style={{ position: "relative", display: "flex", flexDirection: "column", gap: 24, alignItems: "center" }}>
          <span className="ax-pill">
            <span className="ax-dot" />
            {copy.pill}
          </span>
          <h1>
            {copy.title} <span className="ax-grad">{copy.accent}</span>
          </h1>
          <p className="ax-muted" style={{ maxWidth: "60ch", fontSize: "1.2rem" }}>
            {copy.intro}
          </p>
          <a className="ax-btn" href="#savings">
            {copy.seeValue}
          </a>
        </div>
      </section>

      <section aria-label={copy.plansLabel} className="ax-section" style={{ paddingTop: 8, paddingBottom: 28 }}>
        <div className="ax-wrap ax-plans">
          {plans.map((plan, index) => (
            <article key={plan.name} id={`plan-${index}`} className={index === result.index ? "ax-plan on" : "ax-plan"}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, minHeight: 48 }}>
                <span className="ax-ico" style={{ marginBottom: 0 }} aria-hidden="true">
                  {index + 1}
                </span>
                {index === result.index ? <span className="ax-badge">{copy.recommended}</span> : null}
              </div>
              <h3 style={{ fontSize: "1.75rem" }}>{plan.name}</h3>
              <div style={{ borderBlock: "1px solid var(--ax-line)", padding: "20px 0" }}>
                <div className="ax-num ax-grad">{money(plan.mins)}</div>
                <div className="ax-muted" style={{ fontWeight: 600, marginTop: 4 }}>
                  {copy.minutesMonth}
                </div>
                <div className="ax-cap" aria-hidden="true">
                  <i className="lit" />
                  <i className={index > 0 ? "lit" : undefined} />
                  <i className={index > 1 ? "lit" : undefined} />
                </div>
              </div>
              <p style={{ minHeight: 55 }}>
                <span className="ax-k">{copy.bestFor}</span>
                {plan.best}
              </p>
              <div>
                <span className="ax-k" style={{ marginBottom: 12 }}>
                  {copy.includes}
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

      <section aria-label={copy.goLiveLabel} className="ax-section" style={{ paddingTop: 28, paddingBottom: 80 }}>
        <div className="ax-wrap ax-promise">
          <div>
            <b aria-hidden="true">72h</b>
            <p>{copy.goLiveBody}</p>
          </div>
          <div>
            <b aria-hidden="true">24/7</b>
            <p>{copy.supportBody}</p>
          </div>
        </div>
      </section>

      <section id="savings" className="ax-section" style={{ background: "linear-gradient(#0a0f1f, #0f1630 45%, #0a0f1f)" }}>
        <div className="ax-wrap" style={{ display: "flex", flexDirection: "column", gap: 36 }}>
          <div style={{ maxWidth: 820, marginInline: "auto", textAlign: "center", display: "flex", flexDirection: "column", gap: 16, alignItems: "center" }}>
            <h2>
              {copy.valueTitle} <span className="ax-grad">{copy.valueAccent}</span>
            </h2>
            <h3>{copy.valueHead}</h3>
            <p className="ax-muted">{copy.valueBody}</p>
          </div>

          <div style={{ textAlign: "center" }}>
            <div className="ax-seg" role="group" aria-label={copy.presetsLabel}>
              {copy.presets.map((item, index) => (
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
              <h3>{copy.operation}</h3>
              <label style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <span className="ax-muted" style={{ fontSize: "0.94rem" }}>
                  {copy.agents}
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
                  {copy.salary}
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
                  {copy.volume}
                </span>
                <span className="ax-val">{money(calls)} {copy.callsMo}</span>
                <input type="range" min={1000} max={30000} step={500} value={calls} onChange={(event) => { setCalls(Number(event.target.value)); setPreset(-1); }} />
                <span className="ax-ends">
                  <span>1,000</span>
                  <span>30,000</span>
                </span>
              </label>
              <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 12, borderTop: "1px solid var(--ax-line)", paddingTop: 18 }}>
                <button type="button" role="switch" className="ax-switch" aria-checked={overhead} aria-label={copy.overhead} onClick={() => setOverhead((value) => !value)}>
                  <i />
                </button>
                <span style={{ fontWeight: 600, lineHeight: 1.35 }}>{copy.overhead}</span>
                <button type="button" className="ax-info" aria-label={copy.overheadInfo} aria-expanded={tip} onClick={() => setTip((value) => !value)}>
                  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
                    <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.8" />
                    <circle cx="12" cy="8" r="1.15" fill="currentColor" />
                    <path d="M12 11.2v5.2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                </button>
                {tip ? (
                  <div role="tooltip" className="ax-tip">
                    {copy.overheadTip}
                  </div>
                ) : null}
              </div>
              <button type="button" onClick={reset} style={{ alignSelf: "flex-start", minHeight: 44, background: "none", border: 0, padding: 0, color: "#b6bdff", textDecoration: "underline", font: "inherit", fontSize: "0.92rem", cursor: "pointer" }}>
                {copy.reset}
              </button>
            </div>

            <div className="ax-side ax-result">
              <div aria-live="polite" style={{ display: "flex", flexDirection: "column", gap: 22 }}>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <span className="ax-muted">{copy.savings}</span>
                  {result.save > 0 ? (
                    <div>
                      <span style={{ font: "700 clamp(2.8rem, 6vw, 4.6rem)/1.05 'Bricolage Grotesque', sans-serif", letterSpacing: "-0.035em" }}>
                        <span style={{ fontSize: "0.42em", letterSpacing: 0, color: "#b6bdff" }}>AED </span>
                        {money(result.save)}
                      </span>{" "}
                      <span className="ax-muted">{copy.perYear}</span>
                    </div>
                  ) : (
                    <>
                      <h3 style={{ fontSize: "2rem" }}>{copy.noSaveTitle}</h3>
                      <p className="ax-muted" style={{ fontSize: "0.95rem" }}>
                        {copy.noSaveBody}
                      </p>
                    </>
                  )}
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 22 }}>
                  <div className="ax-ring" style={{ background: `conic-gradient(#5fe3b0 ${result.pct}%, rgba(255,255,255,.1) 0)` }}>
                    <span>
                      <strong>{result.save > 0 ? `${result.pct}%` : "—"}</strong>
                      {copy.costReduction}
                    </span>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 10, alignItems: "flex-start" }}>
                    <span className="ax-pill" style={{ color: "#eef1fb" }}>
                      <span className="ax-dot" />
                      {copy.live72}
                    </span>
                    <span className="ax-muted" style={{ fontSize: "0.84rem" }}>
                      {copy.estimateNote}
                    </span>
                  </div>
                </div>
              </div>
              <div className="ax-tiles">
                <div className="ax-tile">
                  <span className="ax-ico" style={{ marginBottom: 0 }}>◷</span>
                  <div>
                    <span className="ax-muted">{copy.coverage}</span>
                    <strong>{copy.coverageValue}</strong>
                    <span className="ax-muted">{copy.coverageNote}</span>
                  </div>
                </div>
                <div className="ax-tile">
                  <span className="ax-ico" style={{ marginBottom: 0 }}>☎</span>
                  <div>
                    <span className="ax-muted">{copy.missed}</span>
                    <strong>~{money(result.missed)} {copy.perMonth}</strong>
                    <span className="ax-muted">{copy.estimated}</span>
                  </div>
                </div>
                <div className="ax-tile">
                  <span className="ax-ico" style={{ marginBottom: 0 }}>✓</span>
                  <div>
                    <span className="ax-muted">{copy.recommendedPlan}</span>
                    <strong>Alexi {result.plan.name}</strong>
                    <a href={`#plan-${result.index}`} style={{ color: "#b6bdff", textDecoration: "underline" }}>
                      {copy.seePlan}
                    </a>
                  </div>
                </div>
              </div>
              <button type="button" className="ax-btn ax-btn-primary" style={{ minHeight: 58 }} onClick={() => setOpen(true)}>
                {copy.discoveryCta}
              </button>
            </div>
          </div>
        </div>
      </section>

      <DiscoveryQuestionnaire open={open} quote={quote} onClose={() => setOpen(false)} />
    </div>
  );
}
