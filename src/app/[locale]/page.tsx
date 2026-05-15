import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Hero } from "@/components/Hero";
import { SectionTitle } from "@/components/SectionTitle";
import { ProductCard } from "@/components/ProductCard";
import { SolutionCard } from "@/components/SolutionCard";
import { NewsCard } from "@/components/NewsCard";
import { products, featuredProductIds } from "@/data/products";
import { news } from "@/data/news";
import type { Metadata } from "next";
import type { Locale } from "@/i18n/routing";

const solutionKeys = ["rail", "mining", "power", "petrochemical"] as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return { title: t("title"), description: t("description") };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const loc = locale as Locale;

  const t = await getTranslations("home");
  const tProducts = await getTranslations("products");
  const tSolutions = await getTranslations("solutions");
  const tIndustries = await getTranslations("solutions.industries");
  const tCommon = await getTranslations("common");

  const featured = products.filter((p) => featuredProductIds.includes(p.id));

  const solutionIcons = [
    <svg key="rail" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
    </svg>,
    <svg key="mining" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5" />
    </svg>,
    <svg key="power" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>,
    <svg key="petro" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
    </svg>,
  ];

  return (
    <>
      <Hero />

      <section className="py-20 section-gradient">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle title={t("productsTitle")} subtitle={t("productsSubtitle")} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                locale={loc}
                learnMore={tProducts("learnMore")}
              />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/products" className="btn-outline inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold">
              {t("viewAll")}
            </Link>
          </div>
        </div>
      </section>

      <section className="section-muted border-y border-border py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle title={t("solutionsTitle")} subtitle={t("solutionsSubtitle")} />
          <div className="grid gap-6 sm:grid-cols-2">
            {solutionKeys.map((key, i) => (
              <SolutionCard
                key={key}
                title={tIndustries(`${key}.title`)}
                description={tIndustries(`${key}.description`)}
                icon={solutionIcons[i]}
                explore={tSolutions("explore")}
              />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/solutions" className="btn-outline inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold">
              {t("viewAll")}
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 section-gradient">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle title={t("newsTitle")} subtitle={t("newsSubtitle")} />
          <div className="grid gap-6 lg:grid-cols-2">
            {news.slice(0, 4).map((item) => (
              <NewsCard key={item.id} item={item} locale={loc} readMore={t("readMore")} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-accent py-16">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            {loc === "zh" ? "需要工业通信方案？" : "Need an industrial communication solution?"}
          </h2>
          <p className="mt-4 text-white/80">
            {loc === "zh"
              ? "拨打 400-863-2699 或联系我们，获取专业选型与技术支持"
              : "Call 400-863-2699 or contact us for expert product selection and support"}
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-block rounded-lg bg-white px-8 py-3 font-semibold text-accent transition-colors hover:bg-surface"
          >
            {tCommon("contactUs")}
          </Link>
        </div>
      </section>
    </>
  );
}
