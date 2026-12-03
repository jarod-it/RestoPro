import { formatCents } from '@/lib/money';
import type { ProductTotals } from '@/types';

/**
 * Totaux de la selection courante, filtres compris. Ils viennent du serveur:
 * la page n affiche qu un extrait pagine, les additionner ici ne donnerait que
 * le total de la page affichee.
 */
export default function InventorySummary({
    totals,
}: {
    totals: ProductTotals;
}) {
    const margin = totals.selling_cents - totals.purchase_cents;

    const cards = [
        { label: 'Références', value: totals.lines.toLocaleString('fr-CA') },
        {
            label: 'Unités en stock',
            value: totals.units.toLocaleString('fr-CA'),
        },
        { label: 'Valeur d achat', value: formatCents(totals.purchase_cents) },
        { label: 'Marge potentielle', value: formatCents(margin) },
    ];

    return (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map((card) => (
                <div
                    key={card.label}
                    className="rounded-xl border border-border bg-card px-4 py-3"
                >
                    <p className="text-xs text-muted-foreground">
                        {card.label}
                    </p>
                    <p className="mt-1 text-xl font-semibold tabular-nums">
                        {card.value}
                    </p>
                </div>
            ))}
        </div>
    );
}
