import { Seo } from "@/components/seo/Seo";
import { OurModel } from "@/components/home/OurModel";
import { OutcomePackages } from "@/components/home/OutcomePackages";
import { PageHero } from "@/components/inner/PageHero";
import { CtaBand } from "@/components/inner/CtaBand";
import { useCopy } from "@/i18n/LanguageProvider";

export function PackagesPage() {
  const pk = useCopy().packages;

  return (
    <>
      <Seo path="/packages" title={pk.seoTitle} description={pk.seoDescription} />
      <PageHero badge={pk.hero.badge} badgeIcon="layers" title={pk.hero.title} accent={pk.hero.accent} body={pk.hero.body} image="/images/solutions/business-systems.png" compact center />
      <OutcomePackages />
      <OurModel />
      <CtaBand title={pk.ctaBand.title} body={pk.ctaBand.body} />
    </>
  );
}
