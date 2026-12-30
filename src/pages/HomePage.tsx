import { Seo } from "@/components/seo/Seo";
import { HomeHero } from "@/components/home/HomeHero";
import { OurModel } from "@/components/home/OurModel";
import { OutcomePackages } from "@/components/home/OutcomePackages";
import { SoftwareCarousel } from "@/components/home/SoftwareCarousel";
import { AutomationSimulator } from "@/components/home/AutomationSimulator";
import { PoweredByAi } from "@/components/home/PoweredByAi";
import { catalogUi } from "@/content/catalog-ui";
import { useCopy, useLanguage } from "@/i18n/LanguageProvider";
import "@/styles/alexi.css";
import "@/styles/dtaas.css";

/**
 * DTaaS Solutions. Same section order as before, restyled to the Alexi product theme.
 */
export function HomePage() {
  const copy = useCopy();
  const { lang } = useLanguage();
  return (
    <div className="alexi dtaas-theme">
      <Seo path="/dtaas" title={catalogUi[lang].dtaasTitle} description={copy.meta.homeDescription} />
      <HomeHero />
      <OurModel />
      <OutcomePackages />
      <SoftwareCarousel />
      <AutomationSimulator />
      <PoweredByAi />
    </div>
  );
}
