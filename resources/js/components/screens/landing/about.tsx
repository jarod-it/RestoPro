const FACTS = [
    {
        value: '4',
        title: 'modules indépendants',
        label: 'Activez la caisse, le recrutement, le planning ou le montage de brigade, séparément ou ensemble.',
    },
    {
        value: '0',
        title: 'migration imposée',
        label: 'Gardez vos outils actuels. RestoPro se branche à côté plutôt que de tout remplacer d un coup.',
    },
    {
        value: '1',
        title: 'base commune',
        label: 'La salle, la cuisine et les équipes partagent les mêmes données, sans double saisie.',
    },
];

export default function About() {
    return (
        <section
            id="a-propos"
            className="scroll-mt-16 border-y border-border bg-brand-blue text-white"
        >
            <div className="mx-auto w-full max-w-7xl px-4 py-24 sm:px-6">
                <div className="max-w-2xl">
                    <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-[2.6rem] sm:leading-[1.1]">
                        RestoPro s adapte à votre environnement
                    </h2>

                    <p className="mt-6 text-base text-white/75">
                        Chaque maison a déjà ses habitudes, ses outils et ses
                        contraintes. Vous décidez ce que vous confiez à
                        RestoPro, et à quel rythme. Rien ne vous oblige à
                        basculer toute votre exploitation pour en tirer quelque
                        chose dès le premier service.
                    </p>
                </div>

                <dl className="mt-14 grid gap-4 sm:grid-cols-3">
                    {FACTS.map((fact) => (
                        <div
                            key={fact.title}
                            className="rounded-2xl border border-white/15 bg-white/8 p-7"
                        >
                            <dt className="flex items-baseline gap-2">
                                <span className="text-5xl font-semibold tracking-tight tabular-nums">
                                    {fact.value}
                                </span>
                                <span className="text-sm font-medium text-white/80">
                                    {fact.title}
                                </span>
                            </dt>
                            <dd className="mt-4 text-sm text-white/70">
                                {fact.label}
                            </dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}
