"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { TechBackground } from "./TechBackground";

export function Hero() {
  const t = useTranslations("hero");
  const tCommon = useTranslations("common");

  return (
    <section className="relative overflow-hidden section-gradient border-b border-border">
      <TechBackground />
      <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-40">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-accent-muted px-4 py-1.5 text-sm font-medium text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {t("badge")}
          </span>
          <h1 className="mt-8 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            {t("title")}
            <br />
            <span className="text-accent">{t("titleHighlight")}</span>
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted sm:text-xl">
            {t("subtitle")}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/products" className="btn-primary rounded-lg px-6 py-3 text-sm font-semibold">
              {t("ctaProducts")}
            </Link>
            <Link
              href="/contact"
              className="btn-outline rounded-lg px-6 py-3 text-sm font-semibold"
            >
              {t("ctaContact")}
            </Link>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {[
            { value: "20+", label: t("stats.products") },
            { value: "5", label: t("stats.industries") },
            { value: tCommon("hotline"), label: t("stats.support") },
          ].map((stat) => (
            <div key={stat.label} className="card-border rounded-xl px-6 py-5 text-center sm:text-left">
              <p className="font-mono text-2xl font-bold text-accent sm:text-3xl">{stat.value}</p>
              <p className="mt-1 text-sm text-muted">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
