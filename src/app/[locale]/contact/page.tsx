import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/PageHeader";
import { company } from "@/data/company";
import type { Locale } from "@/i18n/routing";
import type { Metadata } from "next";

const inputClass =
  "w-full rounded-lg border border-border bg-white px-4 py-2.5 text-foreground outline-none focus:border-accent/50 focus:ring-2 focus:ring-accent/10";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contact" });
  return { title: `${t("title")} | Comark`, description: t("subtitle") };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const loc = locale as Locale;

  const t = await getTranslations("contact");

  return (
    <>
      <PageHeader title={t("title")} subtitle={t("subtitle")} />
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="card-border rounded-xl p-6">
              <p className="text-sm font-medium text-accent">{t("hotline")}</p>
              <a
                href={`tel:${company.hotline}`}
                className="mt-2 block font-mono text-2xl font-bold text-foreground hover:text-accent"
              >
                {company.hotline}
              </a>
            </div>
            <div className="card-border rounded-xl p-6">
              <p className="text-sm font-medium text-accent">{t("phone")}</p>
              <ul className="mt-2 space-y-1 text-muted">
                {company.phones.map((phone) => (
                  <li key={phone}>
                    <a href={`tel:${phone.replace(/[^0-9+]/g, "")}`} className="hover:text-accent">
                      {phone}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="card-border rounded-xl p-6">
              <p className="text-sm font-medium text-accent">{t("email")}</p>
              <a href={`mailto:${company.email}`} className="mt-2 block text-muted hover:text-accent">
                {company.email}
              </a>
            </div>
            <div className="card-border rounded-xl p-6">
              <p className="text-sm font-medium text-accent">{t("address")}</p>
              <p className="mt-2 leading-relaxed text-muted">{company.address[loc]}</p>
            </div>
          </div>

          <form className="card-border rounded-xl p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm text-muted">{t("form.name")}</label>
                <input type="text" className={inputClass} />
              </div>
              <div>
                <label className="mb-1.5 block text-sm text-muted">{t("form.company")}</label>
                <input type="text" className={inputClass} />
              </div>
              <div>
                <label className="mb-1.5 block text-sm text-muted">{t("form.phone")}</label>
                <input type="tel" className={inputClass} />
              </div>
              <div>
                <label className="mb-1.5 block text-sm text-muted">{t("form.email")}</label>
                <input type="email" className={inputClass} />
              </div>
            </div>
            <div className="mt-5">
              <label className="mb-1.5 block text-sm text-muted">{t("form.message")}</label>
              <textarea rows={5} className={inputClass} />
            </div>
            <p className="mt-4 text-xs text-muted">{t("form.note")}</p>
            <button type="button" className="btn-primary mt-6 rounded-lg px-8 py-3 font-semibold sm:w-auto">
              {t("form.submit")}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
