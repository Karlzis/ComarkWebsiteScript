import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/PageHeader";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });
  return { title: `${t("title")} | Comark`, description: t("subtitle") };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("about");
  const highlights = t.raw("highlights.items") as string[];

  const values = [
    { title: t("values.reliability"), desc: t("values.reliabilityDesc") },
    { title: t("values.innovation"), desc: t("values.innovationDesc") },
    { title: t("values.service"), desc: t("values.serviceDesc") },
  ];

  return (
    <>
      <PageHeader title={t("title")} subtitle={t("subtitle")} />
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <p className="max-w-3xl text-lg leading-relaxed text-muted">{t("intro")}</p>

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          <div className="card-border rounded-xl p-8">
            <h2 className="text-xl font-semibold text-accent">{t("mission.title")}</h2>
            <p className="mt-4 leading-relaxed text-muted">{t("mission.text")}</p>
          </div>
          <div className="card-border rounded-xl p-8">
            <h2 className="text-xl font-semibold text-accent">{t("highlights.title")}</h2>
            <ul className="mt-4 space-y-3">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-muted">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <h2 className="mb-8 mt-16 text-2xl font-bold text-foreground">{t("values.title")}</h2>
        <div className="grid gap-6 sm:grid-cols-3">
          {values.map((v) => (
            <div key={v.title} className="card-border rounded-xl p-6">
              <h3 className="font-semibold text-foreground">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
