import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/PageHeader";
import { ProductCard } from "@/components/ProductCard";
import { products, type ProductCategory } from "@/data/products";
import type { Locale } from "@/i18n/routing";
import type { Metadata } from "next";

const categories: ProductCategory[] = ["switch", "fieldbus", "wireless", "converter"];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "products" });
  return { title: `${t("title")} | Comark`, description: t("subtitle") };
}

export default async function ProductsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const loc = locale as Locale;

  const t = await getTranslations("products");

  return (
    <>
      <PageHeader title={t("title")} subtitle={t("subtitle")} />
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {categories.map((category) => {
          const items = products.filter((p) => p.category === category);
          if (items.length === 0) return null;
          return (
            <section key={category} className="mb-16">
              <h2 className="mb-8 flex items-center gap-3 text-xl font-semibold text-foreground">
                <span className="h-8 w-1 rounded-full bg-accent" />
                {t(`categories.${category}`)}
              </h2>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    locale={loc}
                    learnMore={t("learnMore")}
                  />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
