import { Link } from '@inertiajs/react';
import { cn } from '@/lib/utils';
import { create as demoCreate } from '@/routes/demo';

type Service = {
    title: string;
    description: string;
    span?: boolean;
    accent?: boolean;
};

const SERVICES: Service[] = [
    {
        title: 'Caisse et encaissement',
        description:
            'Prise de commande, envoi en cuisine, additions partagées et suivi des ventes pendant le coup de feu.',
        span: true,
        accent: true,
    },
    {
        title: 'Recrutement',
        description:
            'Vos postes publiés, les profils disponibles autour de vous, sans passer par une agence.',
    },
    {
        title: 'Planning des services',
        description:
            'Les semaines construites, les coupures couvertes, les heures suivies sans tableur.',
    },
    {
        title: 'Montage de brigade',
        description:
            'Vous ouvrez ou vous repartez de zéro, on définit les postes et les niveaux attendus avec vous.',
    },
];

export default function Services() {
    return (
        <section id="services" className="scroll-mt-16">
            <div className="mx-auto w-full max-w-7xl px-4 py-24 sm:px-6">
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    <div className="flex flex-col justify-center lg:col-span-1">
                        <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-[2.6rem] sm:leading-[1.1]">
                            Quatre briques, prises une par une
                        </h2>
                        <p className="mt-5 text-base text-muted-foreground">
                            Chacune fonctionne seule. Vous commencez par celle
                            qui vous manque aujourd hui, le reste suit quand
                            vous le décidez.
                        </p>
                        <Link
                            href={demoCreate()}
                            className="mt-6 inline-flex w-fit border-b-2 border-brand-accent pb-1 text-sm font-medium transition-colors hover:text-primary"
                        >
                            Parler de votre besoin
                        </Link>
                    </div>

                    {SERVICES.map((service) => (
                        <article
                            key={service.title}
                            className={cn(
                                'relative flex flex-col overflow-hidden rounded-2xl border p-7 transition-colors',
                                service.accent
                                    ? 'border-brand-accent/40 bg-brand-accent/15'
                                    : 'border-border bg-card hover:border-brand-accent/40',
                                service.span && 'lg:col-span-2',
                            )}
                        >
                            <h3 className="text-xl font-semibold tracking-tight">
                                {service.title}
                            </h3>

                            <p className="mt-3 max-w-md text-sm text-muted-foreground">
                                {service.description}
                            </p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
