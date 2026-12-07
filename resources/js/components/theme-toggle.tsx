import { Moon, Sun } from 'lucide-react';
import { useAppearance } from '@/hooks/use-appearance';
import { cn } from '@/lib/utils';

/**
 * One click between light and dark, available on every screen. The choice is
 * kept in a cookie so the server renders the right theme on the next visit.
 */
export default function ThemeToggle({ className }: { className?: string }) {
    const { resolvedAppearance, updateAppearance } = useAppearance();
    const isDark = resolvedAppearance === 'dark';

    return (
        <button
            type="button"
            onClick={() => updateAppearance(isDark ? 'light' : 'dark')}
            aria-label={
                isDark ? 'Passer au thème clair' : 'Passer au thème sombre'
            }
            title={isDark ? 'Thème clair' : 'Thème sombre'}
            className={cn(
                'relative inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-colors outline-none hover:border-primary/50 hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 active:translate-y-px',
                className,
            )}
        >
            <Sun
                className={cn(
                    'size-4 transition-all duration-200',
                    isDark
                        ? 'scale-0 -rotate-90 opacity-0'
                        : 'scale-100 rotate-0 opacity-100',
                )}
            />
            <Moon
                className={cn(
                    'absolute size-4 transition-all duration-200',
                    isDark
                        ? 'scale-100 rotate-0 opacity-100'
                        : 'scale-0 rotate-90 opacity-0',
                )}
            />
        </button>
    );
}
