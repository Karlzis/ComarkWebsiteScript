import type { NewsItem } from "@/data/news";

interface NewsCardProps {
  item: NewsItem;
  locale: "zh" | "en";
  readMore: string;
}

export function NewsCard({ item, locale, readMore }: NewsCardProps) {
  const [year, month, day] = item.date.split("-");

  return (
    <article className="card-border flex gap-6 rounded-xl p-6 transition-all duration-300">
      <div className="flex shrink-0 flex-col items-center justify-center rounded-lg border border-border bg-surface px-4 py-3 text-center">
        <span className="font-mono text-2xl font-bold text-accent">{day}</span>
        <span className="text-xs text-muted">
          {year}.{month}
        </span>
      </div>
      <div className="min-w-0 flex-1">
        <span className="text-xs font-medium uppercase tracking-wider text-accent/80">
          {item.category[locale]}
        </span>
        <h3 className="mt-1 line-clamp-2 text-lg font-semibold text-foreground">
          {item.title[locale]}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm text-muted">{item.excerpt[locale]}</p>
        <span className="mt-3 inline-block text-sm text-accent hover:underline">
          {readMore}
        </span>
      </div>
    </article>
  );
}
