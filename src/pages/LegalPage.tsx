import { Seo } from "@/components/seo/Seo";
import { PageHero } from "@/components/inner/PageHero";
import { catalogUi } from "@/content/catalog-ui";
import { useCopy, useLanguage } from "@/i18n/LanguageProvider";
import { getSite } from "@/lib/content/repository";

export function LegalPage() {
  const site = getSite();
  const { lang } = useLanguage();
  const ui = catalogUi[lang];
  const hero = useCopy().pageHeroes.privacy;
  return (
    <>
      <Seo path="/privacy" title={ui.privacyTitle} description={ui.privacyDescription} />
      <PageHero badge={hero.badge} badgeIcon="shield" title={hero.title} accent={hero.accent} body={hero.body} compact />
      <section className="bg-white py-20">
        <div className="cs-container max-w-3xl">
          <p className="text-sm leading-7 text-slate-600">
            {ui.privacyBody.replace("{email}", site.contact.email)}
          </p>
        </div>
      </section>
    </>
  );
}
