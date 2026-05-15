interface SolutionCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  explore: string;
}

export function SolutionCard({
  title,
  description,
  icon,
  explore,
}: SolutionCardProps) {
  return (
    <article className="card-border group relative overflow-hidden rounded-xl p-8 transition-all duration-300">
      <div className="relative">
        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl border border-border bg-accent-muted text-accent">
          {icon}
        </div>
        <h3 className="text-xl font-semibold text-foreground">{title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted">{description}</p>
        <span className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-accent">
          {explore}
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </span>
      </div>
    </article>
  );
}
