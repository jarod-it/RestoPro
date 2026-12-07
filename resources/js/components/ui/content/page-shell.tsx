import { cn } from '@/lib/utils';

type Props = {
    children: React.ReactNode;
    className?: string;
    /** Narrow column for forms and reading, instead of the full console width. */
    width?: 'console' | 'form';
};

const WIDTHS = {
    console: 'max-w-[1480px]',
    form: 'max-w-3xl',
} as const;

/**
 * Keeps a back office page from stretching edge to edge on a 2K or 4K screen,
 * where full width leaves content floating in the void.
 */
export default function PageShell({
    children,
    className,
    width = 'console',
}: Props) {
    return (
        <div
            className={cn(
                'mx-auto flex w-full flex-1 flex-col gap-5 px-4 py-5 sm:px-6',
                WIDTHS[width],
                className,
            )}
        >
            {children}
        </div>
    );
}
