import { Link } from '@inertiajs/react';
import { Briefcase, Plus, Trash2, X } from 'lucide-react';
import { useState } from 'react';
import DeleteOfferDialog, {
    type DeleteTarget,
} from '@/components/screens/company/offers/delete-offer-dialog';
import OfferCard from '@/components/screens/company/offers/offer-card';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { create } from '@/routes/company/offers';
import type { CompanyOffer } from '@/types';

export default function OffersIndexScreen({
    offers,
}: {
    offers: CompanyOffer[];
}) {
    const [selected, setSelected] = useState<string[]>([]);
    const [target, setTarget] = useState<DeleteTarget | null>(null);

    const allSelected = offers.length > 0 && selected.length === offers.length;

    const toggle = (id: string) =>
        setSelected((current) =>
            current.includes(id)
                ? current.filter((value) => value !== id)
                : [...current, id],
        );

    const toggleAll = () =>
        setSelected(allSelected ? [] : offers.map((offer) => offer.id));

    return (
        <div className="flex flex-1 flex-col gap-6 p-4">
            <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-semibold tracking-tight">
                        Mes offres
                    </h1>
                    <p className="text-muted-foreground">
                        {offers.length === 0
                            ? 'Aucune offre publiée pour le moment.'
                            : `${offers.length} offre${offers.length > 1 ? 's' : ''} au total.`}
                    </p>
                </div>

                <Button asChild>
                    <Link href={create()}>
                        <Plus />
                        Nouvelle offre
                    </Link>
                </Button>
            </div>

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
                    <Button className="mt-6" asChild>
                        <Link href={create()}>
                            <Plus />
                            Créer une offre
                        </Link>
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
                        />
                    ))}
                </div>
            )}

            <DeleteOfferDialog
                target={target}
                onClose={() => setTarget(null)}
                onDeleted={() => setSelected([])}
            />
        </div>
    );
}
