import type { Product } from "@/data/products";

interface ProductCardProps {
  product: Product;
  locale: "zh" | "en";
  learnMore: string;
}

export function ProductCard({ product, locale, learnMore }: ProductCardProps) {
  return (
    <article className="card-border group flex flex-col rounded-xl p-6 transition-all duration-300">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-lg border border-border bg-surface">
        <svg className="h-7 w-7 text-accent/70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"
          />
        </svg>
      </div>
      <h3 className="text-lg font-semibold text-foreground transition-colors group-hover:text-accent">
        {product.name[locale]}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
        {product.description[locale]}
      </p>
      <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent">
        {learnMore}
        <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </span>
    </article>
  );
}
