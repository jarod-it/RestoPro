import { cn } from '@/lib/utils';

type Props = {
    title: string;
    subtitle?: string;
    actions?: React.ReactNode;
    className?: string;
};

/**
 * Page heading of the back office: a large title, a quiet line of context
 * underneath, and the actions pushed to the right.
 */
export default function ConsoleHeader({
    title,
    subtitle,
    actions,
    className,
}: Props) {
    return (
        <div
            className={cn(
                'flex flex-wrap items-end justify-between gap-4',
                className,
            )}
        >
            <div>
                <h1 className="text-[1.65rem] leading-tight font-semibold tracking-tight">
                    {title}
                </h1>
                {subtitle && (
                    <p className="mt-1 text-sm text-muted-foreground">
                        {subtitle}
                    </p>
                )}
            </div>

            {actions && (
                <div className="flex flex-wrap items-center gap-2">
                    {actions}
                </div>
            )}
        </div>
    );
}
