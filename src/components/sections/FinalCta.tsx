import { CtaBand } from "@/components/inner/CtaBand";
import { useLanguage } from "@/i18n/LanguageProvider";

const DETAIL_CTA = {
  en: {
    title: "Ready to Transform Your Business Technology",
    body: "Partner with ZillionxAI for software, AI and hardware delivered as one plan.",
  },
  ar: {
    title: "جاهز لتطوير تقنيات أعمالك",
    body: "اعمل مع ZillionxAI على البرمجيات والذكاء الاصطناعي والأجهزة ضمن خطة واحدة.",
  },
} as const;

export function FinalCta({ productSlug }: { productSlug?: string }) {
  const { lang } = useLanguage();
  const cta = DETAIL_CTA[lang === "ar" ? "ar" : "en"];
  return <CtaBand title={cta.title} body={cta.body} productSlug={productSlug} />;
}
