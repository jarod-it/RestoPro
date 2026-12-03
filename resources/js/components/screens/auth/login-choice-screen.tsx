import { Link } from '@inertiajs/react';
import { ArrowRight, Building2, HardHat } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { create as demoCreate } from '@/routes/demo';
import { company, worker } from '@/routes/login';

type Choice = {
    icon: LucideIcon;
    title: string;
    description: string;
    points: string[];
    href: ReturnType<typeof worker>;
    cta: string;
};

const CHOICES: Choice[] = [
    {
        icon: HardHat,
        title: 'Travailleur',
        description: 'Vous cherchez un contrat en restauration.',
        points: [
            'Parcourir les offres près de chez vous',
            'Postuler en un clic',
            'Suivre vos candidatures',
        ],
        href: worker(),
        cta: 'Connexion travailleur',
    },
    {
        icon: Building2,
        title: 'Entreprise',
        description: 'Vous recrutez pour votre restaurant.',
        points: [
            'Publier vos postes',
            'Recevoir les candidatures',
            'Gérer vos offres',
        ],
        href: company(),
        cta: 'Connexion entreprise',
    },
];

export default function LoginChoiceScreen() {
    return (
        <div className="mx-auto w-full max-w-5xl px-4 py-20 sm:px-6">
            <div className="text-center">
                <h1 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                    Comment souhaitez-vous vous connecter ?
                </h1>
                <p className="mt-4 text-base text-muted-foreground">
                    Choisissez l espace qui correspond à votre compte.
                </p>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-2">
                {CHOICES.map((choice) => (
                    <Link
                        key={choice.title}
                        href={choice.href}
                        className="group flex flex-col rounded-2xl border border-border bg-card p-8 transition-all outline-none hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-lg focus-visible:ring-[3px] focus-visible:ring-ring/50"
                    >
                        <span className="flex size-16 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
                            <choice.icon className="size-8" />
                        </span>

                        <h2 className="mt-6 text-2xl font-semibold tracking-tight">
                            {choice.title}
                        </h2>
                        <p className="mt-2 text-muted-foreground">
                            {choice.description}
                        </p>

                        <ul className="mt-6 flex flex-1 flex-col gap-2 text-sm text-muted-foreground">
                            {choice.points.map((point) => (
                                <li key={point} className="flex gap-2">
                                    <span
                                        aria-hidden
                                        className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                                    />
                                    {point}
                                </li>
                            ))}
                        </ul>

                        <Button
                            className="mt-8 w-full justify-between"
                            tabIndex={-1}
                            asChild
                        >
                            <span>
                                {choice.cta}
                                <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
                            </span>
                        </Button>
                    </Link>
                ))}
            </div>

            <p className="mt-12 text-center text-sm text-muted-foreground">
                Pas encore de compte ?{' '}
                <TextLink href={demoCreate()}>Demander une démo</TextLink>
            </p>
        </div>
    );
}
