"use client";

import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";

const navItems = [
  { href: "/", key: "home" },
  { href: "/products", key: "products" },
  { href: "/solutions", key: "solutions" },
  { href: "/about", key: "about" },
  { href: "/contact", key: "contact" },
] as const;

export function Header() {
  const t = useTranslations("nav");
  const tCommon = useTranslations("common");
  const locale = useLocale();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const switchLocale = locale === "zh" ? "en" : "zh";

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface">
            <span className="font-mono text-sm font-bold text-accent">C</span>
          </div>
          <div>
            <span className="text-lg font-semibold tracking-tight text-foreground">
              {locale === "zh" ? "讯记科技" : "Comark"}
            </span>
            <span className="block text-xs text-muted">
              {locale === "zh" ? "工业互联网通信" : "Industrial Communication"}
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href))
                  ? "bg-accent-muted text-accent"
                  : "text-muted hover:bg-surface hover:text-foreground"
              }`}
            >
              {t(item.key)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href={pathname}
            locale={switchLocale}
            className="rounded-lg border border-border px-3 py-1.5 text-sm font-medium text-accent transition-colors hover:bg-surface"
          >
            {switchLocale === "zh" ? "中文" : "EN"}
          </Link>
          <a
            href={`tel:${tCommon("hotline").replace(/-/g, "")}`}
            className="btn-primary hidden rounded-lg px-4 py-2 text-sm font-semibold sm:block"
          >
            {tCommon("hotline")}
          </a>
          <button
            type="button"
            className="rounded-lg p-2 text-muted md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="border-t border-border px-4 py-4 md:hidden">
          {navItems.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-4 py-3 text-muted hover:bg-surface hover:text-foreground"
            >
              {t(item.key)}
            </Link>
          ))}
          <a
            href={`tel:${tCommon("hotline").replace(/-/g, "")}`}
            className="btn-primary mt-2 block rounded-lg px-4 py-3 text-center font-semibold"
          >
            {tCommon("hotline")}
          </a>
        </nav>
      )}
    </header>
  );
}
