import { Seo } from "@/components/seo/Seo";
import { HomeHero } from "@/components/home/HomeHero";
import { OurModel } from "@/components/home/OurModel";
import { OutcomePackages } from "@/components/home/OutcomePackages";
import { SoftwareServices } from "@/components/home/SoftwareServices";
import { AutomationSimulator } from "@/components/home/AutomationSimulator";
import { PoweredByAi } from "@/components/home/PoweredByAi";
import { useCopy } from "@/i18n/LanguageProvider";
import "@/styles/alexi.css";
import "@/styles/dtaas.css";

/**
 * DTaaS Solutions, restyled to the Alexi product theme.
 */
export function HomePage() {
  const copy = useCopy();
  return (
    <div className="alexi dtaas-theme">
      <Seo path="/dtaas" title="DTaaS Solutions" description={copy.meta.homeDescription} />
      <HomeHero />
      <OurModel />
      <OutcomePackages />
      <SoftwareServices />
      <AutomationSimulator />
      <PoweredByAi />
    </div>
  );
}
