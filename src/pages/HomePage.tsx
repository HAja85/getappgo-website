import { Seo } from "@/components/seo/Seo";
import { HomeHero } from "@/components/home/HomeHero";
import { OurModel } from "@/components/home/OurModel";
import { OutcomePackages } from "@/components/home/OutcomePackages";
import { SoftwareCarousel } from "@/components/home/SoftwareCarousel";
import { AutomationSimulator } from "@/components/home/AutomationSimulator";
import { HardwareSourcing } from "@/components/home/HardwareSourcing";
import { PoweredByAi } from "@/components/home/PoweredByAi";
import { useCopy } from "@/i18n/LanguageProvider";
import "@/styles/alexi.css";
import "@/styles/dtaas.css";

/**
 * DTaaS Solutions. Same section order as before, restyled to the Alexi product theme.
 */
export function HomePage() {
  const copy = useCopy();
  return (
    <div className="alexi dtaas-theme">
      <Seo path="/dtaas" title="DTaaS Solutions" description={copy.meta.homeDescription} />
      <HomeHero />
      <OurModel />
      <OutcomePackages />
      <SoftwareCarousel />
      <AutomationSimulator />
      <HardwareSourcing />
      <PoweredByAi />
    </div>
  );
}
