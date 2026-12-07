import { cn } from '@/lib/utils';

export type Stat = {
    label: string;
    value: string;
    /** Small status dot, as on an instrument panel. */
    tone?: 'neutral' | 'accent' | 'warning' | 'danger';
};

const DOTS: Record<NonNullable<Stat['tone']>, string> = {
    neutral: 'bg-muted-foreground/50',
    accent: 'bg-brand-accent',
    warning: 'bg-amber-500',
    danger: 'bg-destructive',
};

/**
 * Row of compact readings above a console page. Deliberately small: these are
 * instrument readings, not the content of the page.
 */
export default function StatStrip({
    stats,
    className,
}: {
    stats: Stat[];
    className?: string;
}) {
    return (
        <div className={cn('flex flex-wrap items-center gap-2', className)}>
            {stats.map((stat) => (
                <div
                    key={stat.label}
                    className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-1.5"
                >
                    <span
                        aria-hidden
                        className={cn(
                            'size-1.5 shrink-0 rounded-full',
                            DOTS[stat.tone ?? 'neutral'],
                        )}
                    />
                    <span className="text-xs text-muted-foreground">
                        {stat.label}
                    </span>
                    <span className="text-xs font-semibold tabular-nums">
                        {stat.value}
                    </span>
                </div>
            ))}
        </div>
    );
}
