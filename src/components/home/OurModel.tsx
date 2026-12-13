import { IconTile, SectionTitle } from "@/components/inner/Blocks";
import { useCopy } from "@/i18n/LanguageProvider";

/** "Our model" from the packages page, used on DTaaS in place of What we do. */
export function OurModel({ overlap = false }: { overlap?: boolean }) {
  const company = useCopy().company;
  return (
    <section className={overlap ? "relative z-[1] -mt-4 overflow-hidden rounded-t-[40px] bg-[#020617] py-20 text-white lg:py-24" : "bg-[#020617] py-20 text-white lg:py-24"}>
      <div className="cs-container">
        <SectionTitle pill={company.modelPill} pillIcon="workflow" title={company.modelTitle} body={company.modelBody} dark />
        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {company.pillars.map((pillar, index) => (
            <li key={pillar.title} className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="flex items-center justify-between">
                <IconTile icon={pillar.icon} className="from-[#505FD0] to-[#CA51AA]" />
                <span className="text-3xl font-bold text-white/15">{String(index + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="mt-5 font-heading text-lg font-bold">{pillar.title}</h3>
              <p className="mt-2 text-sm text-white/70">{pillar.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
