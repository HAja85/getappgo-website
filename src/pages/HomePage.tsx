import { Seo } from "@/components/seo/Seo";
import { HomeHero } from "@/components/home/HomeHero";
import { OurModel } from "@/components/home/OurModel";
import { OutcomePackages } from "@/components/home/OutcomePackages";
import { SoftwareCarousel } from "@/components/home/SoftwareCarousel";
import { AutomationSimulator } from "@/components/home/AutomationSimulator";
import { HardwareSourcing } from "@/components/home/HardwareSourcing";
import { PoweredByAi } from "@/components/home/PoweredByAi";
import { useCopy } from "@/i18n/LanguageProvider";

/**
 * Section order follows the reference homepage:
 * hero → our model → packages built around outcomes → core service carousel → live simulator →
 * direct sourcing tiles → powered-by-AI horizontal track → footer.
 * (Awards and Insights were removed by request.)
 */
export function HomePage() {
  const copy = useCopy();
  return (
    <>
      <Seo path="/dtaas" title="DTaaS Solutions" description={copy.meta.homeDescription} />
      <HomeHero />
      <OurModel overlap />
      <OutcomePackages />
      <SoftwareCarousel />
      <AutomationSimulator />
      <HardwareSourcing />
      <PoweredByAi />
    </>
  );
}
