import type { Lang } from "@/i18n/LanguageProvider";
import { catalogAr } from "@/content/catalog-ar";
import {
  getAiAgents,
  getAiVoice,
  getCategories,
  getFaqs,
  getFaqsByIds,
  getIndustries,
  getIndustryBySlug,
  getProductBySlug,
  getProducts,
  getProductsForIndustry,
  getProductsForSolution,
  getRelatedProducts,
  getSolutionBySlug,
  getSolutions,
} from "@/lib/content/repository";
import type { AiVoiceAgent, AiVoiceContent, Faq, Industry, Product, ProductCategoryMeta, Solution } from "@/types";

function overlayProduct(product: Product): Product {
  const extra = catalogAr.products[product.slug];
  if (!extra) return product;
  return {
    ...product,
    ...extra,
    hero: { ...product.hero, ...extra.hero },
    seo: { ...product.seo, ...extra.seo },
    cta: {
      primary: { ...product.cta.primary, label: extra.cta?.primary ?? product.cta.primary.label },
      secondary: product.cta.secondary
        ? { ...product.cta.secondary, label: extra.cta?.secondary ?? product.cta.secondary.label }
        : undefined,
    },
    sections: product.sections.map((section, index) => ({
      ...section,
      title: extra.sections?.[index]?.title ?? section.title,
    })),
  };
}

export function localizedCategories(lang: Lang): ProductCategoryMeta[] {
  const categories = getCategories();
  if (lang !== "ar") return categories;
  return categories.map((category) => ({ ...category, ...catalogAr.categories[category.id] }));
}

export function localizedProducts(lang: Lang): Product[] {
  const products = getProducts();
  return lang === "ar" ? products.map(overlayProduct) : products;
}

export function localizedProduct(lang: Lang, slug: string): Product | undefined {
  const product = getProductBySlug(slug);
  if (!product) return undefined;
  return lang === "ar" ? overlayProduct(product) : product;
}

export function localizedRelated(lang: Lang, product: Product): Product[] {
  return getRelatedProducts(product).map((item) => (lang === "ar" ? overlayProduct(item) : item));
}

export function localizedSolutions(lang: Lang): Solution[] {
  const solutions = getSolutions();
  if (lang !== "ar") return solutions;
  return solutions.map((solution) => ({ ...solution, ...(catalogAr.solutions as Record<string, Partial<Solution>>)[solution.slug] }));
}

export function localizedSolution(lang: Lang, slug: string): Solution | undefined {
  const solution = getSolutionBySlug(slug);
  if (!solution) return undefined;
  return lang === "ar" ? { ...solution, ...(catalogAr.solutions as Record<string, Partial<Solution>>)[slug] } : solution;
}

export function localizedProductsForSolution(lang: Lang, slug: string): Product[] {
  return getProductsForSolution(slug).map((item) => (lang === "ar" ? overlayProduct(item) : item));
}

export function localizedIndustries(lang: Lang): Industry[] {
  const industries = getIndustries();
  if (lang !== "ar") return industries;
  return industries.map((industry) => ({ ...industry, ...(catalogAr.industries as Record<string, Partial<Industry>>)[industry.slug] }));
}

export function localizedIndustry(lang: Lang, slug: string): Industry | undefined {
  const industry = getIndustryBySlug(slug);
  if (!industry) return undefined;
  return lang === "ar" ? { ...industry, ...(catalogAr.industries as Record<string, Partial<Industry>>)[slug] } : industry;
}

export function localizedProductsForIndustry(lang: Lang, slug: string): Product[] {
  return getProductsForIndustry(slug).map((item) => (lang === "ar" ? overlayProduct(item) : item));
}

export function localizedIndustriesForProduct(lang: Lang, product: Product): Industry[] {
  return product.industries
    .map((slug) => localizedIndustry(lang, slug))
    .filter((item): item is Industry => Boolean(item));
}

export function localizedFaqs(lang: Lang): Faq[] {
  const faqs = getFaqs();
  if (lang !== "ar") return faqs;
  return faqs.map((faq) => ({ ...faq, ...(catalogAr.faqs as Record<string, Partial<Faq>>)[faq.id] }));
}

export function localizedFaqsByIds(lang: Lang, ids: string[]): Faq[] {
  return getFaqsByIds(ids).map((faq) => (lang === "ar" ? { ...faq, ...(catalogAr.faqs as Record<string, Partial<Faq>>)[faq.id] } : faq));
}

export function localizedAgents(lang: Lang): AiVoiceAgent[] {
  const agents = getAiAgents();
  if (lang !== "ar") return agents;
  return agents.map((agent) => {
    const extra = (catalogAr.agents as Record<string, Partial<AiVoiceAgent> & { ctaLabel?: string }>)[agent.slug];
    return extra ? { ...agent, ...extra, preview: agent.preview, cta: { ...agent.cta, label: extra.ctaLabel ?? agent.cta.label } } : agent;
  });
}

export function localizedVoice(lang: Lang): AiVoiceContent {
  const voice = getAiVoice();
  if (lang !== "ar") return voice;
  return {
    ...voice,
    marketplace: { ...voice.marketplace, ...catalogAr.voice.marketplace },
    outcomes: {
      ...voice.outcomes,
      ...catalogAr.voice.outcomes,
      items: voice.outcomes.items.map((item) => ({ ...item, ...catalogAr.voice.outcomes.items[item.id] })),
    },
    collaboration: {
      ...voice.collaboration,
      ...catalogAr.voice.collaboration,
      nodes: voice.collaboration.nodes.map((node) => ({
        ...node,
        label: catalogAr.voice.collaboration.nodes[node.id] ?? node.label,
      })),
    },
    business: {
      ...voice.business,
      ...catalogAr.voice.business,
      applications: voice.business.applications.map((app) => ({ ...app, ...catalogAr.voice.business.applications[app.id] })),
      cashout: { ...voice.business.cashout, ...catalogAr.voice.business.cashout },
      banking: {
        ...voice.business.banking,
        ...catalogAr.voice.business.banking,
        systemRows: voice.business.banking.systemRows.map((row, index) => ({
          ...row,
          label: catalogAr.voice.business.banking.systemRows[index] ?? row.label,
        })),
      },
    },
    console: {
      ...voice.console,
      liveLabel: catalogAr.voice.console.liveLabel,
      networkLabel: catalogAr.voice.console.networkLabel,
      nodes: voice.console.nodes.map((node) => ({
        ...node,
        label: catalogAr.voice.console.nodes[node.id] ?? node.label,
      })),
    },
  };
}
