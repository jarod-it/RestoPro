import { Briefcase, Plus, Trash2, X } from 'lucide-react';
import { useState } from 'react';
import DeleteOfferDialog, {
    type DeleteTarget,
} from '@/components/screens/company/offers/delete-offer-dialog';
import OfferCard from '@/components/screens/company/offers/offer-card';
import OfferDialog, {
    type OfferTarget,
} from '@/components/screens/company/offers/offer-dialog';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import ConsoleHeader from '@/components/ui/content/console-header';
import PageShell from '@/components/ui/content/page-shell';
import StatStrip from '@/components/ui/content/stat-strip';
import { Label } from '@/components/ui/label';
import type { CompanyOffer, ContractTypeOption } from '@/types';

export default function OffersIndexScreen({
    offers,
    types,
}: {
    offers: CompanyOffer[];
    types: ContractTypeOption[];
}) {
    const [selected, setSelected] = useState<string[]>([]);
    const [target, setTarget] = useState<DeleteTarget | null>(null);
    const [formTarget, setFormTarget] = useState<OfferTarget | null>(null);

    const allSelected = offers.length > 0 && selected.length === offers.length;

    const toggle = (id: string) =>
        setSelected((current) =>
            current.includes(id)
                ? current.filter((value) => value !== id)
                : [...current, id],
        );

    const toggleAll = () =>
        setSelected(allSelected ? [] : offers.map((offer) => offer.id));

    const online = offers.filter((offer) => offer.is_published).length;
    const applications = offers.reduce(
        (total, offer) => total + offer.applications_count,
        0,
    );

    return (
        <PageShell>
            <ConsoleHeader
                title="Mes offres"
                subtitle={
                    offers.length === 0
                        ? 'Aucune offre publiée pour le moment.'
                        : `${offers.length} offre${offers.length > 1 ? 's' : ''} au total.`
                }
                actions={
                    <Button onClick={() => setFormTarget({ kind: 'create' })}>
                        <Plus />
                        Nouvelle offre
                    </Button>
                }
            />

            {offers.length > 0 && (
                <StatStrip
                    stats={[
                        {
                            label: 'En ligne',
                            value: String(online),
                            tone: 'accent',
                        },
                        {
                            label: 'Brouillons',
                            value: String(offers.length - online),
                        },
                        {
                            label: 'Candidatures',
                            value: String(applications),
                            tone: applications > 0 ? 'accent' : 'neutral',
                        },
                    ]}
                />
            )}

            {offers.length > 0 && (
                <div className="flex h-14 items-center justify-between gap-4 overflow-hidden rounded-lg border border-border bg-card px-4">
                    <div className="flex min-w-0 items-center gap-3">
                        <Checkbox
                            id="select-all"
                            checked={allSelected}
                            onCheckedChange={toggleAll}
                        />
                        <Label htmlFor="select-all" className="font-normal">
                            Tout sélectionner
                        </Label>

                        <span className="hidden truncate text-sm text-muted-foreground sm:inline">
                            {selected.length === 0
                                ? 'Cliquez une carte pour la sélectionner'
                                : `${selected.length} sélectionnée${selected.length > 1 ? 's' : ''}`}
                        </span>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                        <Button
                            variant="ghost"
                            size="sm"
                            disabled={selected.length === 0}
                            onClick={() => setSelected([])}
                        >
                            <X />
                            Tout désélectionner
                        </Button>
                        <Button
                            variant="destructive"
                            size="sm"
                            disabled={selected.length === 0}
                            onClick={() =>
                                setTarget({ kind: 'many', ids: selected })
                            }
                        >
                            <Trash2 />
                            Supprimer la sélection
                        </Button>
                    </div>
                </div>
            )}

            {offers.length === 0 ? (
                <div className="flex flex-col items-center rounded-xl border border-dashed border-border py-20 text-center">
                    <span className="flex size-12 items-center justify-center rounded-full bg-accent text-accent-foreground">
                        <Briefcase className="size-6" />
                    </span>
                    <p className="mt-4 font-medium">Votre première offre</p>
                    <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                        Publiez un poste pour commencer à recevoir des
                        candidatures de travailleurs près de chez vous.
                    </p>
                    <Button
                        className="mt-6"
                        onClick={() => setFormTarget({ kind: 'create' })}
                    >
                        <Plus />
                        Créer une offre
                    </Button>
                </div>
            ) : (
                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                    {offers.map((offer) => (
                        <OfferCard
                            key={offer.id}
                            offer={offer}
                            isSelected={selected.includes(offer.id)}
                            onToggle={toggle}
                            onDelete={(value) =>
                                setTarget({ kind: 'single', offer: value })
                            }
                            onEdit={(value) =>
                                setFormTarget({ kind: 'edit', offer: value })
                            }
                        />
                    ))}
                </div>
            )}

            <DeleteOfferDialog
                target={target}
                onClose={() => setTarget(null)}
                onDeleted={() => setSelected([])}
            />

            <OfferDialog
                target={formTarget}
                types={types}
                onClose={() => setFormTarget(null)}
            />
        </PageShell>
    );
}
