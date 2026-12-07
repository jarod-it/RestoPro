import { cn } from '@/lib/utils';

/**
 * A control of the demonstration console: it reacts to the pointer so the
 * console feels alive, but it does nothing. Nothing here is wired to a server.
 */
export function DeadControl({
    children,
    className,
    label,
}: {
    children: React.ReactNode;
    className?: string;
    label: string;
}) {
    return (
        <span
            role="button"
            tabIndex={-1}
            aria-label={`${label} (démonstration, sans effet)`}
            className={cn(
                'inline-flex cursor-pointer items-center gap-2 rounded-lg border border-border bg-card px-2.5 py-1.5 text-xs transition-all duration-150 select-none hover:border-primary/50 hover:bg-accent active:scale-[0.97]',
                className,
            )}
        >
            {children}
        </span>
    );
}

export function DemoStat({
    label,
    value,
    tone = 'neutral',
}: {
    label: string;
    value: string;
    tone?: 'neutral' | 'accent' | 'warning';
}) {
    return (
        <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-2.5 py-1.5">
            <span
                aria-hidden
                className={cn(
                    'size-1.5 rounded-full',
                    tone === 'accent' && 'bg-primary',
                    tone === 'warning' && 'bg-amber-500',
                    tone === 'neutral' && 'bg-muted-foreground/50',
                )}
            />
            <span className="text-[11px] text-muted-foreground">{label}</span>
            <span className="text-[11px] font-semibold tabular-nums">
                {value}
            </span>
        </div>
    );
}

export function DemoPill({
    children,
    tone = 'neutral',
}: {
    children: React.ReactNode;
    tone?: 'neutral' | 'accent' | 'warning' | 'danger' | 'outline';
}) {
    return (
        <span
            className={cn(
                'inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium',
                tone === 'accent' && 'bg-primary text-primary-foreground',
                tone === 'outline' &&
                    'border border-border text-muted-foreground',
                tone === 'neutral' && 'bg-secondary text-secondary-foreground',
                tone === 'warning' &&
                    'bg-amber-100 text-amber-800 dark:bg-amber-950/50 dark:text-amber-300',
                tone === 'danger' &&
                    'bg-red-100 text-red-700 dark:bg-red-950/50 dark:text-red-300',
            )}
        >
            {children}
        </span>
    );
}

export function DemoPanel({
    title,
    subtitle,
    actions,
    children,
}: {
    title: string;
    subtitle: string;
    actions?: React.ReactNode;
    children: React.ReactNode;
}) {
    return (
        <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                    <h3 className="text-lg leading-tight font-semibold tracking-tight">
                        {title}
                    </h3>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                        {subtitle}
                    </p>
                </div>
                {actions}
            </div>

            {children}
        </div>
    );
}
