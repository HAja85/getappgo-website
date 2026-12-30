import { Link, Navigate, useParams } from "react-router";
import { Seo } from "@/components/seo/Seo";
import { PageHero } from "@/components/inner/PageHero";
import { Container } from "@/components/ui/Container";
import { ProductCard } from "@/components/products/ProductCard";
import { FinalCta } from "@/components/sections/FinalCta";
import { catalogUi } from "@/content/catalog-ui";
import { useLanguage } from "@/i18n/LanguageProvider";
import { localizedProductsForSolution, localizedSolution } from "@/lib/content/localized";

export function SolutionDetailsPage() {
  const { slug } = useParams();
  const { lang } = useLanguage();
  const ui = catalogUi[lang];
  const solution = slug ? localizedSolution(lang, slug) : undefined;
  if (!solution) return <Navigate to="/solutions" replace />;
  const products = localizedProductsForSolution(lang, solution.slug);

  return (
    <>
      <Seo path={`/solutions/${solution.slug}`} title={solution.name} description={solution.description} image={solution.visual} />
      <PageHero badge={ui.solution} badgeIcon="zap" title={solution.name} body={solution.description} image={solution.visual} compact />
      <Container className="py-20">
        <div className="grid gap-5 md:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
        <p className="mt-8 text-sm">
          <Link to="/solutions" className="font-semibold text-[#182793]">
            {ui.allSolutions}
          </Link>
        </p>
      </Container>
      <FinalCta />
    </>
  );
}
