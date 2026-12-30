import { Link } from "react-router";
import { catalogUi } from "@/content/catalog-ui";
import { useLanguage } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/cn";

type BrandLogoProps = {
  tone?: "light" | "dark";
  size?: "md" | "lg";
  className?: string;
  asLink?: boolean;
};

/** ZillionxAI lockup: white wordmark on dark surfaces, dark wordmark on light surfaces. */
export function BrandLogo({ tone = "dark", size = "md", className, asLink = true }: BrandLogoProps) {
  const { lang } = useLanguage();
  const src =
    tone === "light"
      ? "/images/brand/zillionxai-lockup-on-dark.png"
      : "/images/brand/zillionxai-lockup-on-light.png";

  const content = (
    <img
      src={src}
      alt="ZillionxAI"
      width={960}
      height={265}
      className={cn("w-auto", size === "lg" ? "h-12 md:h-14" : "h-8 md:h-9", className)}
    />
  );

  if (!asLink) return content;
  return (
    <Link to="/" aria-label={catalogUi[lang].home} className="focus-ring rounded-lg">
      {content}
    </Link>
  );
}
