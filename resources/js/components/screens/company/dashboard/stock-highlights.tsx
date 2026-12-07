import { Link } from '@inertiajs/react';
import { ArrowUpRight } from 'lucide-react';
import SectionIcon from '@/components/screens/client/section-icon';
import { index as inventory } from '@/routes/company/inventory';
import type { SectionSummary, StockLine } from '@/types';

type Props = {
    section: SectionSummary;
    lines: StockLine[];
};

/**
 * The handful of inventory lines that weigh the most, rather than the whole
 * stock, which lives in its own tab.
 */
export default function StockHighlights({ section, lines }: Props) {
    return (
        <section className="overflow-hidden rounded-xl border border-border bg-card">
            <header className="flex items-center justify-between gap-3 border-b border-border px-5 py-3">
                <span className="flex items-center gap-2.5">
                    <SectionIcon sectionKey="inventory" />
                    <span>
                        <h3 className="text-sm font-semibold tracking-tight">
                            Inventaire
                        </h3>
                        <p className="text-xs text-muted-foreground">
                            {section.headline} {section.caption}
                        </p>
                    </span>
                </span>

                <Link
                    href={inventory()}
                    className="flex items-center gap-1 rounded-md text-xs text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
                >
                    Tout voir
                    <ArrowUpRight className="size-3.5" />
                </Link>
            </header>

            {lines.length === 0 ? (
                <p className="px-5 py-10 text-center text-sm text-muted-foreground">
                    Aucune référence enregistrée pour le moment.
                </p>
            ) : (
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-border text-xs text-muted-foreground">
                            <th className="px-5 py-2 text-left font-medium">
                                Référence
                            </th>
                            <th className="px-5 py-2 text-right font-medium">
                                Quantité
                            </th>
                            <th className="px-5 py-2 text-right font-medium">
                                Prix de vente
                            </th>
                            <th className="px-5 py-2 text-right font-medium">
                                Valeur
                            </th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {lines.map((line) => (
                            <tr
                                key={line.id}
                                className="even:bg-brand-accent/12"
                            >
                                <td className="truncate px-5 py-2.5 font-medium">
                                    {line.name}
                                </td>
                                <td className="px-5 py-2.5 text-right tabular-nums">
                                    {line.quantity}
                                </td>
                                <td className="px-5 py-2.5 text-right text-muted-foreground tabular-nums">
                                    {line.selling_price}
                                </td>
                                <td className="px-5 py-2.5 text-right font-semibold tabular-nums">
                                    {line.value}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </section>
    );
}
