import { Link } from '@inertiajs/react';
import { ArrowRight, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { create as demoCreate } from '@/routes/demo';

const POINTS = [
    'Filtrez par ville, taux horaire, temps plein ou partiel',
    'Repérez qui travaille en semaine ou la fin de semaine',
    'Ouvrez le CV du candidat en un clic',
];

/**
 * A real capture of the back office, so a prospect sees the product before
 * asking for a demonstration.
 */
export default function ProductPreview() {
    return (
        <section className="scroll-mt-16 border-t border-border bg-muted/50">
            <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
                <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.3fr]">
                    <div>
                        <p className="text-sm font-medium tracking-wide text-primary uppercase">
                            Dans le back office
                        </p>

                        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                            Trouvez du personnel disponible sans publier d
                            annonce
                        </h2>

                        <p className="mt-4 text-base text-muted-foreground">
                            Les travailleurs publient leurs disponibilités. Vous
                            cherchez dedans comme dans un carnet d adresses, et
                            vous contactez directement les profils qui collent à
                            votre service.
                        </p>

                        <ul className="mt-8 flex flex-col gap-3">
                            {POINTS.map((point) => (
                                <li key={point} className="flex gap-3">
                                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                                        <Check className="size-3.5" />
                                    </span>
                                    <span className="text-sm text-muted-foreground">
                                        {point}
                                    </span>
                                </li>
                            ))}
                        </ul>

                        <Button className="mt-10 rounded-full" asChild>
                            <Link href={demoCreate()}>
                                Voir une démonstration
                                <ArrowRight />
                            </Link>
                        </Button>
                    </div>

                    <figure className="overflow-hidden rounded-xl border border-border bg-card shadow-xl">
                        <img
                            src="/images/apercu-dashboard.jpg"
                            alt="Le back office RestoPro affichant la recherche de profils disponibles, avec ses filtres par ville, taux horaire et période de travail."
                            width={800}
                            height={455}
                            loading="lazy"
                            className="w-full"
                        />
                        <figcaption className="border-t border-border px-4 py-3 text-xs text-muted-foreground">
                            Recherche de profils, telle qu elle apparaît dans
                            votre espace entreprise.
                        </figcaption>
                    </figure>
                </div>
            </div>
        </section>
    );
}
