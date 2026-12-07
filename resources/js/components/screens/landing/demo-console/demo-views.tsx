import {
    Download,
    FileCheck2,
    FileX2,
    Pencil,
    Plus,
    SlidersHorizontal,
    Trash2,
} from 'lucide-react';
import {
    DEMO_OFFERS,
    DEMO_PRODUCTS,
    DEMO_PROFILES,
    DEMO_REQUESTS,
    type DemoSection,
} from '@/components/screens/landing/demo-console/demo-data';
import {
    DeadControl,
    DemoPanel,
    DemoPill,
    DemoStat,
} from '@/components/screens/landing/demo-console/demo-parts';
import { cn } from '@/lib/utils';

function Dashboard() {
    return (
        <DemoPanel
            title="Bonjour Le Comptoir Saint-Denis"
            subtitle="Espace entreprise."
        >
            <div className="flex flex-wrap gap-2">
                <DemoStat label="Offres en ligne" value="2" tone="accent" />
                <DemoStat label="Candidatures" value="4" tone="accent" />
                <DemoStat label="Stock faible" value="2" tone="warning" />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-border bg-card p-4">
                    <p className="text-sm font-semibold">Dernière demande</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                        Camille Tremblay, Responsable de salle
                    </p>
                    <div className="mt-3 flex gap-2">
                        <DemoPill tone="neutral">En attente</DemoPill>
                        <DemoPill tone="outline">CV joint</DemoPill>
                    </div>
                </div>

                <div className="rounded-xl border border-border bg-card p-4">
                    <p className="text-sm font-semibold">Valeur du stock</p>
                    <p className="mt-1 text-2xl font-semibold tabular-nums">
                        33 249,17 $
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                        663 unités, 10 références
                    </p>
                </div>
            </div>
        </DemoPanel>
    );
}

function Offers() {
    return (
        <DemoPanel
            title="Mes offres"
            subtitle="3 offres au total."
            actions={
                <DeadControl
                    label="Nouvelle offre"
                    className="border-primary bg-primary text-primary-foreground hover:bg-primary/90"
                >
                    <Plus className="size-3.5" />
                    Nouvelle offre
                </DeadControl>
            }
        >
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {DEMO_OFFERS.map((offer) => (
                    <article
                        key={offer.id}
                        className="group rounded-xl border border-border bg-card p-4 transition-shadow hover:shadow-md"
                    >
                        <div className="flex items-start justify-between gap-2">
                            <p className="text-sm font-semibold">
                                {offer.title}
                            </p>
                            <DemoPill
                                tone={offer.online ? 'accent' : 'outline'}
                            >
                                {offer.online ? 'En ligne' : 'Brouillon'}
                            </DemoPill>
                        </div>

                        <p className="mt-1 text-xs text-muted-foreground">
                            {offer.meta}
                        </p>

                        <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
                            <span className="text-sm font-semibold tabular-nums">
                                {offer.rate}
                            </span>
                            <span className="flex gap-1.5">
                                <DeadControl
                                    label="Modifier"
                                    className="px-1.5 py-1"
                                >
                                    <Pencil className="size-3.5" />
                                </DeadControl>
                                <DeadControl
                                    label="Supprimer"
                                    className="border-destructive/40 px-1.5 py-1 text-destructive hover:bg-destructive/10"
                                >
                                    <Trash2 className="size-3.5" />
                                </DeadControl>
                            </span>
                        </div>
                    </article>
                ))}
            </div>
        </DemoPanel>
    );
}

function Requests() {
    return (
        <DemoPanel
            title="Demandes d embauche"
            subtitle="3 demandes reçues, regroupées par offre."
        >
            <div className="flex flex-col gap-3">
                {DEMO_REQUESTS.map((group) => (
                    <section
                        key={group.contract}
                        className="overflow-hidden rounded-xl border border-border bg-card"
                    >
                        <header className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-3">
                            <div>
                                <p className="text-sm font-semibold">
                                    {group.contract}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                    {group.meta}
                                </p>
                            </div>
                            <DemoPill tone="neutral">
                                {group.people.length} demande
                                {group.people.length > 1 ? 's' : ''}
                            </DemoPill>
                        </header>

                        <ul className="divide-y divide-border">
                            {group.people.map((person) => (
                                <li
                                    key={person.email}
                                    className="flex flex-wrap items-center justify-between gap-3 px-4 py-3"
                                >
                                    <div>
                                        <p className="text-sm font-medium">
                                            {person.name}
                                        </p>
                                        <p className="text-xs text-muted-foreground">
                                            {person.email}
                                        </p>
                                    </div>

                                    {person.cv ? (
                                        <DeadControl label="Télécharger le CV">
                                            <Download className="size-3.5" />
                                            CV
                                        </DeadControl>
                                    ) : (
                                        <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                            <FileX2 className="size-3.5" />
                                            Sans CV
                                        </span>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </section>
                ))}
            </div>
        </DemoPanel>
    );
}

function Profiles() {
    return (
        <DemoPanel
            title="Profils disponibles"
            subtitle="3 profils publiés par des travailleurs en recherche."
        >
            <div className="grid gap-3 lg:grid-cols-[13rem_1fr]">
                <aside className="rounded-xl border border-border bg-card p-3">
                    <p className="flex items-center gap-2 text-xs font-semibold">
                        <SlidersHorizontal className="size-3.5" />
                        Filtres
                    </p>

                    <div className="mt-3 flex flex-col gap-2">
                        {[
                            'Toutes les villes',
                            'Temps plein ou partiel',
                            'Taux max 30 $',
                        ].map((filter) => (
                            <DeadControl
                                key={filter}
                                label={filter}
                                className="justify-between text-muted-foreground"
                            >
                                {filter}
                            </DeadControl>
                        ))}
                    </div>

                    <div className="mt-3 flex flex-col gap-1.5">
                        {['En semaine', 'Fin de semaine'].map((period) => (
                            <span
                                key={period}
                                className="flex items-center gap-2 text-xs text-muted-foreground"
                            >
                                <span className="size-3 rounded border border-border" />
                                {period}
                            </span>
                        ))}
                    </div>
                </aside>

                <div className="grid gap-3 sm:grid-cols-2">
                    {DEMO_PROFILES.map((profile) => (
                        <article
                            key={profile.id}
                            className="rounded-xl border border-border bg-card p-4"
                        >
                            <div className="flex items-start justify-between gap-2">
                                <div>
                                    <p className="text-sm font-semibold">
                                        {profile.name}
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                        {profile.headline}
                                    </p>
                                </div>
                                <DemoPill tone="neutral">
                                    {profile.availability}
                                </DemoPill>
                            </div>

                            <p className="mt-3 text-xs text-muted-foreground">
                                {profile.city}, {profile.years} ans d expérience
                            </p>

                            <div className="mt-3 flex flex-wrap gap-1.5">
                                {profile.periods.map((period) => (
                                    <DemoPill key={period} tone="outline">
                                        {period}
                                    </DemoPill>
                                ))}
                                <DemoPill tone="outline">
                                    <FileCheck2 className="mr-1 size-3" />
                                    CV
                                </DemoPill>
                            </div>

                            <p className="mt-4 border-t border-border pt-3 text-sm font-semibold tabular-nums">
                                {profile.rate}
                                <span className="text-xs font-normal text-muted-foreground">
                                    {' '}
                                    souhaités
                                </span>
                            </p>
                        </article>
                    ))}
                </div>
            </div>
        </DemoPanel>
    );
}

function Inventory() {
    return (
        <DemoPanel
            title="Inventaire"
            subtitle="Produits en stock, prix et valeur du parc."
            actions={
                <DeadControl
                    label="Ajouter un produit"
                    className="border-primary bg-primary text-primary-foreground hover:bg-primary/90"
                >
                    <Plus className="size-3.5" />
                    Ajouter un produit
                </DeadControl>
            }
        >
            <div className="flex flex-wrap gap-2">
                <DemoStat label="Références" value="10" />
                <DemoStat label="Unités" value="663" tone="accent" />
                <DemoStat label="Valeur d achat" value="33 249,17 $" />
                <DemoStat
                    label="Marge potentielle"
                    value="19 945,39 $"
                    tone="accent"
                />
            </div>

            <div className="overflow-hidden rounded-xl border border-border bg-card">
                <table className="w-full text-xs">
                    <thead className="border-b border-border text-left text-muted-foreground">
                        <tr>
                            <th className="px-3 py-2 font-medium">Produit</th>
                            <th className="px-3 py-2 font-medium">État</th>
                            <th className="px-3 py-2 text-right font-medium">
                                Qté
                            </th>
                            <th className="px-3 py-2 text-right font-medium">
                                Achat
                            </th>
                            <th className="px-3 py-2 text-right font-medium">
                                Vente
                            </th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {DEMO_PRODUCTS.map((product) => (
                            <tr
                                key={product.name}
                                className="transition-colors hover:bg-accent/60"
                            >
                                <td className="px-3 py-2 font-medium">
                                    {product.name}
                                </td>
                                <td className="px-3 py-2">
                                    <span
                                        className={cn(
                                            'rounded-full px-2 py-0.5 text-[10px] font-medium',
                                            product.state === 'out' &&
                                                'bg-red-100 text-red-700 dark:bg-red-950/50 dark:text-red-300',
                                            product.state === 'low' &&
                                                'bg-amber-100 text-amber-800 dark:bg-amber-950/50 dark:text-amber-300',
                                            product.state === 'ok' &&
                                                'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300',
                                        )}
                                    >
                                        {product.state === 'out'
                                            ? 'Rupture'
                                            : product.state === 'low'
                                              ? 'Stock faible'
                                              : 'En stock'}
                                    </span>
                                </td>
                                <td className="px-3 py-2 text-right tabular-nums">
                                    {product.qty}
                                </td>
                                <td className="px-3 py-2 text-right tabular-nums">
                                    {product.buy}
                                </td>
                                <td className="px-3 py-2 text-right tabular-nums">
                                    {product.sell}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </DemoPanel>
    );
}

export const DEMO_VIEWS: Record<DemoSection, () => React.JSX.Element> = {
    'tableau-de-bord': Dashboard,
    'mes-offres': Offers,
    'demandes-embauche': Requests,
    'profils-disponibles': Profiles,
    inventaire: Inventory,
};
