import { Link } from '@inertiajs/react';
import { ArrowUpRight } from 'lucide-react';
import SectionIcon from '@/components/screens/client/section-icon';
import { cn } from '@/lib/utils';
import type { SectionSummary } from '@/types';

type Props = {
    section: SectionSummary;
    href: string;
    linkLabel: string;
    /** Sea glass wash, to break the run of white cards. */
    tinted?: boolean;
    children?: React.ReactNode;
};

/**
 * Where one section of the back office stands, read without opening it.
 */
export default function SectionSummaryCard({
    section,
    href,
    linkLabel,
    tinted = false,
    children,
}: Props) {
    return (
        <article
            className={cn(
                'flex flex-col overflow-hidden rounded-xl border',
                tinted
                    ? 'border-brand-accent/55 bg-brand-accent/22'
                    : 'border-border bg-card',
            )}
        >
            <header
                className={cn(
                    'flex items-center justify-between gap-3 border-b px-5 py-3',
                    tinted ? 'border-brand-accent/40' : 'border-border',
                )}
            >
                <span className="flex items-center gap-2.5">
                    <SectionIcon sectionKey={section.key} />
                    <h3 className="text-sm font-semibold tracking-tight">
                        {section.title}
                    </h3>
                </span>

                <Link
                    href={href}
                    className="flex items-center gap-1 rounded-md text-xs text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
                >
                    {linkLabel}
                    <ArrowUpRight className="size-3.5" />
                </Link>
            </header>

            <div className="px-5 pt-4">
                <p className="text-3xl leading-none font-semibold tracking-tight tabular-nums">
                    {section.headline}
                </p>
                <p className="mt-1.5 text-sm text-muted-foreground">
                    {section.caption}
                </p>
            </div>

            {children}

            <dl
                className={cn(
                    'mt-4 flex-1 divide-y px-5 pb-1',
                    tinted ? 'divide-brand-accent/35' : 'divide-border',
                )}
            >
                {section.figures.map((figure) => (
                    <div
                        key={figure.label}
                        className="flex items-center justify-between gap-4 py-2.5"
                    >
                        <dt className="text-sm text-muted-foreground">
                            {figure.label}
                        </dt>
                        <dd className="truncate text-sm font-medium">
                            {figure.value}
                        </dd>
                    </div>
                ))}
            </dl>
        </article>
    );
}
