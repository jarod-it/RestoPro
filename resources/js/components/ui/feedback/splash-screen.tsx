import { useEffect, useState } from 'react';
import AppLogoIcon from '@/components/app-logo-icon';
import { playWelcomeChime } from '@/lib/chime';
import { cn } from '@/lib/utils';

export type SplashVariant = 'site' | 'worker' | 'company';

type Props = {
    variant: SplashVariant;
    /** Key kept in sessionStorage so the screen plays once per visit. */
    once?: string;
    label?: string;
};

const DURATION_MS = 1800;
const FADE_MS = 400;

const VARIANTS: Record<
    SplashVariant,
    { ring: string; sweep: string; label: string }
> = {
    site: {
        ring: 'border-primary/20 border-t-primary',
        sweep: 'bg-primary',
        label: 'RestoPro',
    },
    worker: {
        ring: 'border-brand-accent/25 border-t-brand-accent',
        sweep: 'bg-brand-accent',
        label: 'Espace travailleur',
    },
    company: {
        ring: 'border-primary/20 border-t-primary',
        sweep: 'bg-primary',
        label: 'Espace entreprise',
    },
};

/**
 * Short branded screen shown on arrival. It loads nothing: it only gives the
 * app a moment to settle and tells you which space you just entered.
 */
export default function SplashScreen({ variant, once, label }: Props) {
    const [visible, setVisible] = useState(() => {
        if (typeof window === 'undefined') {
            return false;
        }

        if (once && window.sessionStorage.getItem(once) === 'seen') {
            return false;
        }

        return true;
    });
    const [leaving, setLeaving] = useState(false);

    useEffect(() => {
        if (!visible) {
            return;
        }

        if (once) {
            window.sessionStorage.setItem(once, 'seen');
        }

        playWelcomeChime(variant);

        const fade = window.setTimeout(() => setLeaving(true), DURATION_MS);
        const hide = window.setTimeout(
            () => setVisible(false),
            DURATION_MS + FADE_MS,
        );

        return () => {
            window.clearTimeout(fade);
            window.clearTimeout(hide);
        };
    }, [visible, once, variant]);

    if (!visible) {
        return null;
    }

    const tone = VARIANTS[variant];

    return (
        <div
            role="status"
            aria-live="polite"
            aria-label={label ?? tone.label}
            className={cn(
                'fixed inset-0 z-100 flex flex-col items-center justify-center gap-8 bg-background transition-opacity duration-400 motion-reduce:transition-none',
                leaving && 'pointer-events-none opacity-0',
            )}
        >
            <div className="relative flex size-32 items-center justify-center">
                {variant === 'worker' ? (
                    <>
                        <span
                            className={cn(
                                'absolute inset-0 rounded-full border-2 border-brand-accent/30 motion-safe:animate-ping',
                            )}
                        />
                        <span className="absolute inset-3 rounded-full border-2 border-brand-accent/50" />
                    </>
                ) : (
                    <span
                        className={cn(
                            'absolute inset-0 rounded-full border-4 motion-safe:animate-spin',
                            tone.ring,
                        )}
                    />
                )}

                <AppLogoIcon className="size-16 motion-safe:animate-in motion-safe:zoom-in-75 motion-safe:duration-700" />
            </div>

            <div className="flex flex-col items-center gap-3">
                <p className="text-lg font-semibold tracking-tight">
                    {label ?? tone.label}
                </p>

                <span className="h-1 w-40 overflow-hidden rounded-full bg-muted">
                    <span
                        className={cn(
                            'block h-full w-1/3 rounded-full motion-safe:animate-[splash-sweep_1.1s_ease-in-out_infinite]',
                            tone.sweep,
                        )}
                    />
                </span>
            </div>
        </div>
    );
}
