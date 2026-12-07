import { Link } from '@inertiajs/react';
import { Building2, CalendarCheck, HardHat } from 'lucide-react';
import AppLogoIcon from '@/components/app-logo-icon';
import ThemeToggle from '@/components/theme-toggle';
import { home } from '@/routes';

/**
 * Login chrome: the form on the left, a panel of the product on the right.
 */
export default function AuthSplitScreen({
    title,
    description,
    children,
    footer,
}: {
    title: string;
    description: string;
    children: React.ReactNode;
    footer?: React.ReactNode;
}) {
    return (
        <div className="flex min-h-svh flex-col items-center justify-center bg-muted/40 p-3 lg:p-5">
            <div className="grid w-full max-w-[80rem] flex-1 overflow-hidden rounded-2xl border border-border bg-background lg:max-h-[46rem] lg:grid-cols-2">
                <div className="flex flex-col p-6 sm:p-10">
                    <div className="flex items-center justify-between gap-4">
                        <Link
                            href={home()}
                            className="flex items-center gap-2 rounded-md outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
                        >
                            <AppLogoIcon className="size-8 shrink-0" />
                            <span className="font-semibold tracking-tight">
                                RestoPro
                            </span>
                        </Link>

                        <ThemeToggle />
                    </div>

                    <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-10">
                        <h1 className="text-2xl font-semibold tracking-tight">
                            {title}
                        </h1>
                        <p className="mt-2 text-sm text-muted-foreground">
                            {description}
                        </p>

                        <div className="mt-8">{children}</div>
                    </div>

                    {footer && (
                        <div className="mx-auto w-full max-w-sm text-center text-sm text-muted-foreground">
                            {footer}
                        </div>
                    )}
                </div>

                <div className="relative hidden overflow-hidden bg-primary lg:block">
                    <img
                        src="/images/hero-terrasse.jpg"
                        alt=""
                        aria-hidden
                        className="absolute inset-0 size-full object-cover opacity-60"
                    />
                    <div
                        aria-hidden
                        className="absolute inset-0 bg-linear-to-br from-primary/80 via-primary/40 to-brand-mid/70"
                    />

                    <div className="relative flex h-full flex-col justify-between p-10">
                        <p className="max-w-sm text-2xl leading-snug font-semibold text-white">
                            La salle, la cuisine et les équipes, pilotées au
                            même endroit.
                        </p>

                        <div className="flex flex-col gap-3">
                            <div className="flex w-fit items-center gap-3 rounded-xl border border-white/20 bg-white/15 px-4 py-3 backdrop-blur-md">
                                <span className="flex size-9 items-center justify-center rounded-lg bg-white/20 text-white">
                                    <CalendarCheck className="size-4" />
                                </span>
                                <span className="text-sm text-white">
                                    Service du soir, 8 personnes planifiées
                                </span>
                            </div>

                            <div className="ml-10 flex w-fit items-center gap-3 rounded-xl border border-white/20 bg-white/15 px-4 py-3 backdrop-blur-md">
                                <span className="flex size-9 items-center justify-center rounded-lg bg-white/20 text-white">
                                    <HardHat className="size-4" />
                                </span>
                                <span className="text-sm text-white">
                                    3 nouvelles demandes d embauche
                                </span>
                            </div>

                            <div className="flex w-fit items-center gap-3 rounded-xl border border-white/20 bg-white/15 px-4 py-3 backdrop-blur-md">
                                <span className="flex size-9 items-center justify-center rounded-lg bg-white/20 text-white">
                                    <Building2 className="size-4" />
                                </span>
                                <span className="text-sm text-white">
                                    Stock à jour, 10 références suivies
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
