import { cn } from '@/lib/utils';

/**
 * The RestoPro mark. The navy artwork is swapped for a lighter tint in dark
 * mode so it keeps enough contrast against a dark surface.
 */
export default function AppLogoIcon({ className }: { className?: string }) {
    return (
        <>
            <img
                src="/images/logo.png"
                alt=""
                aria-hidden
                className={cn('object-contain dark:hidden', className)}
            />
            <img
                src="/images/logo-dark.png"
                alt=""
                aria-hidden
                className={cn('hidden object-contain dark:block', className)}
            />
        </>
    );
}
