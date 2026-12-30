import { useMemo, useState } from "react";
import { Link } from "react-router";
import { ProductCard } from "@/components/products/ProductCard";
import { catalogUi } from "@/content/catalog-ui";
import { useLanguage } from "@/i18n/LanguageProvider";
import { localizedCategories, localizedProducts } from "@/lib/content/localized";
import { cn } from "@/lib/cn";
import type { ProductCategory } from "@/types";

export function ProductGrid({ initialCategory }: { initialCategory?: ProductCategory | "all" }) {
  const { lang } = useLanguage();
  const ui = catalogUi[lang];
  const products = localizedProducts(lang);
  const categories = localizedCategories(lang);
  const [family, setFamily] = useState<ProductCategory | "all">(initialCategory ?? "all");

  const visible = useMemo(
    () => (family === "all" ? products : products.filter((product) => product.category === family)),
    [family, products],
  );

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2">
        <FilterChip active={family === "all"} onClick={() => setFamily("all")}>
          {ui.all}
        </FilterChip>
        {categories.map((category) => (
          <FilterChip
            key={category.id}
            active={family === category.id}
            onClick={() => setFamily(category.id)}
          >
            {category.label}
          </FilterChip>
        ))}
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
      <p className="mt-8 text-center text-sm text-muted">
        {ui.lookingElse}{" "}
        <Link to="/contact" className="text-accent-strong">
          {ui.talkToExpert}
        </Link>
      </p>
    </div>
  );
}

function FilterChip({
  active,
  children,
  onClick,
}: {
  active: boolean;
  children: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-full border px-4 py-2 text-sm",
        active ? "border-accent bg-accent/15 text-mist" : "border-line text-muted hover:text-mist",
      )}
    >
      {children}
    </button>
  );
}
