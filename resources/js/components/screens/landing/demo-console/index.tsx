import { Link } from '@inertiajs/react';
import {
    Bell,
    Boxes,
    Briefcase,
    Inbox,
    LayoutGrid,
    PanelLeft,
    Search,
    UserRoundSearch,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useState } from 'react';
import AppLogoIcon from '@/components/app-logo-icon';
import type { DemoSection } from '@/components/screens/landing/demo-console/demo-data';
import { DeadControl } from '@/components/screens/landing/demo-console/demo-parts';
import { DEMO_VIEWS } from '@/components/screens/landing/demo-console/demo-views';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { create as demoCreate } from '@/routes/demo';

const NAV: { id: DemoSection; label: string; icon: LucideIcon }[] = [
    { id: 'tableau-de-bord', label: 'Tableau de bord', icon: LayoutGrid },
    { id: 'mes-offres', label: 'Mes offres', icon: Briefcase },
    { id: 'demandes-embauche', label: 'Demandes d embauche', icon: Inbox },
    {
        id: 'profils-disponibles',
        label: 'Profils disponibles',
        icon: UserRoundSearch,
    },
    { id: 'inventaire', label: 'Inventaire', icon: Boxes },
];

/**
 * A back office you can actually click, built entirely in the browser with
 * fixed data. The five sections of the rail switch the panel; every other
 * control answers to the pointer but does nothing.
 */
export default function DemoConsole() {
    const [section, setSection] = useState<DemoSection>('tableau-de-bord');
    const View = DEMO_VIEWS[section];
    const current = NAV.find((item) => item.id === section);

    return (
        <section className="relative overflow-hidden">
            <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/60 to-transparent"
            />

            <div className="mx-auto w-full max-w-7xl px-4 py-24 sm:px-6">
                <h2 className="mx-auto max-w-3xl text-center text-3xl font-semibold tracking-tight text-balance sm:text-[2.6rem] sm:leading-[1.1]">
                    Une interface conçue pour faciliter vos services
                </h2>

                <div className="mt-10 overflow-hidden rounded-2xl border border-border bg-card shadow-2xl shadow-primary/10">
                    <div className="flex items-center gap-3 border-b border-border bg-muted/60 px-4 py-2.5">
                        <span className="flex gap-1.5">
                            <span className="size-2.5 rounded-full bg-destructive/60" />
                            <span className="size-2.5 rounded-full bg-amber-400/70" />
                            <span className="size-2.5 rounded-full bg-primary" />
                        </span>
                        <span className="truncate rounded-md bg-background px-3 py-1 font-mono text-xs text-muted-foreground">
                            restopro.ca/entreprise/{section}
                        </span>
                    </div>

                    <div className="grid md:grid-cols-[13.5rem_1fr]">
                        <nav
                            aria-label="Sections de la démonstration"
                            className="flex gap-1 overflow-x-auto border-b border-border bg-sidebar p-3 md:flex-col md:border-r md:border-b-0"
                        >
                            <span className="mb-2 hidden items-center gap-2 px-2 md:flex">
                                <AppLogoIcon className="size-7 shrink-0" />
                                <span className="text-sm font-semibold">
                                    RestoPro
                                </span>
                            </span>

                            {NAV.map((item) => {
                                const isActive = item.id === section;

                                return (
                                    <button
                                        key={item.id}
                                        type="button"
                                        onClick={() => setSection(item.id)}
                                        aria-current={
                                            isActive ? 'page' : undefined
                                        }
                                        className={cn(
                                            'flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-left text-sm transition-all duration-150 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 active:scale-[0.98]',
                                            isActive
                                                ? 'bg-sidebar-accent font-medium text-sidebar-accent-foreground'
                                                : 'text-muted-foreground hover:bg-sidebar-accent/60 hover:text-foreground',
                                        )}
                                    >
                                        <item.icon className="size-4 shrink-0" />
                                        <span className="whitespace-nowrap">
                                            {item.label}
                                        </span>
                                    </button>
                                );
                            })}
                        </nav>

                        <div className="min-w-0">
                            <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
                                <span className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <PanelLeft className="size-4" />
                                    {current?.label}
                                </span>

                                <span className="flex items-center gap-2">
                                    <DeadControl
                                        label="Rechercher"
                                        className="text-muted-foreground"
                                    >
                                        <Search className="size-3.5" />
                                        Rechercher
                                    </DeadControl>
                                    <DeadControl
                                        label="Notifications"
                                        className="relative px-1.5 py-1"
                                    >
                                        <Bell className="size-3.5" />
                                        <span className="absolute -top-1 -right-1 size-2 rounded-full bg-destructive" />
                                    </DeadControl>
                                </span>
                            </div>

                            <div
                                key={section}
                                className="h-[30rem] overflow-y-auto p-5 motion-safe:animate-in motion-safe:duration-300 motion-safe:fade-in motion-safe:slide-in-from-bottom-1"
                            >
                                <View />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                    <Button size="lg" asChild>
                        <Link href={demoCreate()}>Demander une démo</Link>
                    </Button>
                    <p className="text-sm text-muted-foreground">
                        Les boutons de cette démonstration ne font rien, les
                        chiffres sont fictifs.
                    </p>
                </div>
            </div>
        </section>
    );
}
