import { Link } from "react-router";
import { Seo } from "@/components/seo/Seo";
import { PageHero } from "@/components/inner/PageHero";
import { catalogUi } from "@/content/catalog-ui";
import { useCopy, useLanguage } from "@/i18n/LanguageProvider";

export function NotFoundPage() {
  const copy = useCopy();
  const { lang } = useLanguage();
  const ui = catalogUi[lang];
  const hero = copy.pageHeroes.notFound;
  return (
    <>
      <Seo path="/404" title={ui.notFoundTitle} description={ui.notFoundDescription} />
      <PageHero
        badge={hero.badge}
        badgeIcon="alert"
        title={hero.title}
        accent={hero.accent}
        body={hero.body}
        compact
        actions={
          <Link to="/" className="btn-primary px-5 py-2.5 text-sm">
            {copy.nav.home}
          </Link>
        }
      />
    </>
  );
}
