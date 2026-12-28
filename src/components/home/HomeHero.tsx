import { Link } from "react-router";
import { useDemo } from "@/components/contact/DemoProvider";
import { Icon } from "@/components/zillion/Icon";
import { useCopy } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/cn";

export function HomeHero() {
  const copy = useCopy();
  const { openDemo } = useDemo();
  const hero = copy.hero;

  return (
    <section className="ax-hero dtaas-hero">
      <div className="ax-glow ax-g1" aria-hidden="true" />
      <div className="ax-glow ax-g2" aria-hidden="true" />
      <div className="ax-grid" aria-hidden="true" />

      <div className="ax-wrap relative">
        <p className="ax-pill">
          <span className="ax-dot" />
          {hero.badge}
        </p>
        <h1 className="mt-6 max-w-[12ch]">{hero.title}</h1>
        <p className="ax-lead">{hero.sub}</p>
        <div className="ax-cta-row">
          <button type="button" onClick={() => openDemo({ intent: "demo" })} className="ax-btn ax-btn-primary">
            {hero.cta}
            <Icon name="chevronsRight" size={18} className="rtl:-scale-x-100" />
          </button>
        </div>

        <dl className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4">
          {hero.stats.map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-[rgba(160,175,255,0.14)] bg-[#121a36] px-4 py-5">
              <dd
                dir="ltr"
                className={cn("font-[family-name:var(--ax-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl", stat.gradient && "ax-grad")}
              >
                {stat.value}
              </dd>
              <dt className="mt-2 text-xs font-semibold tracking-[0.12em] text-[#9aa5c9] uppercase">{stat.label}</dt>
            </div>
          ))}
        </dl>

        <div className="mt-8 max-w-md rounded-[26px] border border-[rgba(160,175,255,0.14)] bg-[linear-gradient(180deg,rgba(24,33,68,0.9),rgba(14,20,42,0.95))] p-4 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.8)]">
          <div className="flex items-end gap-3">
            <img src="/images/zillion/agent-avatar.svg" alt="" width={72} height={72} className="h-16 w-16 shrink-0" />
            <div>
              <p className="text-sm font-semibold text-white">{copy.hero.agent.title}</p>
              <p className="mt-1 text-sm leading-5 text-[#9aa5c9]">{copy.hero.agent.body}</p>
            </div>
          </div>
          <Link to="/ai-voice-agents" className="ax-btn ax-btn-primary mt-4 w-full">
            {copy.hero.agent.cta}
          </Link>
        </div>
      </div>
    </section>
  );
}
