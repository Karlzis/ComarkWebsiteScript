"use client";

import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { company } from "@/data/company";

export function Footer() {
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");
  const locale = useLocale() as "zh" | "en";

  const navItems = [
    { href: "/", key: "home" },
    { href: "/products", key: "products" },
    { href: "/solutions", key: "solutions" },
    { href: "/about", key: "about" },
    { href: "/contact", key: "contact" },
  ] as const;

  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-white">
                <span className="font-mono text-sm font-bold text-accent">C</span>
              </div>
              <div>
                <p className="font-semibold text-foreground">
                  {locale === "zh" ? "讯记科技" : "Comark"}
                </p>
                <p className="text-sm text-muted">{t("tagline")}</p>
              </div>
            </div>
            <p className="text-sm text-muted">{company.name[locale]}</p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-accent">
              {locale === "zh" ? "快速链接" : "Quick Links"}
            </h3>
            <ul className="space-y-2">
              {navItems.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted transition-colors hover:text-accent"
                  >
                    {tNav(item.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-accent">
              {locale === "zh" ? "联系方式" : "Contact"}
            </h3>
            <ul className="space-y-2 text-sm text-muted">
              <li>
                <a href={`tel:${company.hotline}`} className="hover:text-accent">
                  {company.hotline}
                </a>
              </li>
              <li>
                <a href={`mailto:${company.email}`} className="hover:text-accent">
                  {company.email}
                </a>
              </li>
              <li>{company.address[locale]}</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-sm text-muted sm:flex-row">
          <p>{t("copyright")}</p>
          <p>{t("icp")}</p>
        </div>
      </div>
    </footer>
  );
}
