import {
    Boxes,
    Briefcase,
    CalendarDays,
    FileText,
    Inbox,
    Send,
    UserRound,
    UserRoundSearch,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

const ICONS: Record<string, LucideIcon> = {
    offers: Briefcase,
    hiring: Inbox,
    talents: UserRoundSearch,
    inventory: Boxes,
    applications: Send,
    calendar: CalendarDays,
    profile: UserRound,
    cv: FileText,
};

/**
 * The badge that lets a section be recognised before its title is read.
 */
export default function SectionIcon({
    sectionKey,
    className,
}: {
    sectionKey: string;
    className?: string;
}) {
    const Icon = ICONS[sectionKey] ?? Briefcase;

    return (
        <span
            aria-hidden
            className={cn(
                'flex size-8 shrink-0 items-center justify-center rounded-lg bg-brand-accent/25 text-primary',
                className,
            )}
        >
            <Icon className="size-4" />
        </span>
    );
}
