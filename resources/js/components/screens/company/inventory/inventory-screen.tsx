import { Form, Link, router } from '@inertiajs/react';
import { Pencil, Plus, Search, Trash2, X } from 'lucide-react';
import { useState } from 'react';
import ConsoleHeader from '@/components/ui/content/console-header';
import PageShell from '@/components/ui/content/page-shell';
import StatStrip from '@/components/ui/content/stat-strip';
import ProductDialog, {
    type ProductTarget,
} from '@/components/screens/company/inventory/product-dialog';
import StockBadge from '@/components/screens/company/inventory/stock-badge';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { formatCents } from '@/lib/money';
import { destroy, index } from '@/routes/company/inventory';
import type { InventoryFilters, Product, ProductTotals } from '@/types';

type Props = {
    products: {
        data: Product[];
        meta: { current_page: number; last_page: number; total: number };
        links: { previous: string | null; next: string | null };
    };
    totals: ProductTotals;
    filters: InventoryFilters;
};

export default function InventoryScreen({ products, totals, filters }: Props) {
    const [toDelete, setToDelete] = useState<Product | null>(null);
    const [formTarget, setFormTarget] = useState<ProductTarget | null>(null);
    const hasFilters =
        filters.search !== null || filters.from !== null || filters.to !== null;

    return (
        <PageShell>
            <ConsoleHeader
                title="Inventaire"
                subtitle="Produits en stock, prix et valeur du parc."
                actions={
                    <Button onClick={() => setFormTarget({ kind: 'create' })}>
                        <Plus />
                        Ajouter un produit
                    </Button>
                }
            />

            <StatStrip
                stats={[
                    {
                        label: 'Références',
                        value: totals.lines.toLocaleString('fr-CA'),
                    },
                    {
                        label: 'Unités',
                        value: totals.units.toLocaleString('fr-CA'),
                        tone: totals.units === 0 ? 'warning' : 'accent',
                    },
                    {
                        label: 'Valeur d achat',
                        value: formatCents(totals.purchase_cents),
                    },
                    {
                        label: 'Marge potentielle',
                        value: formatCents(
                            totals.selling_cents - totals.purchase_cents,
                        ),
                        tone: 'accent',
                    },
                ]}
            />

            <Form
                {...index.form()}
                className="flex flex-wrap items-end gap-3 rounded-lg border border-border bg-card p-4"
            >
                <div className="grid min-w-56 flex-1 gap-2">
                    <Label htmlFor="search">Produit</Label>
                    <div className="relative">
                        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            id="search"
                            name="search"
                            defaultValue={filters.search ?? ''}
                            placeholder="Nom du produit"
                            className="pl-9"
                        />
                    </div>
                </div>

                <div className="grid gap-2">
                    <Label htmlFor="from">Entré depuis</Label>
                    <Input
                        id="from"
                        name="from"
                        type="date"
                        defaultValue={filters.from ?? ''}
                    />
                </div>

                <div className="grid gap-2">
                    <Label htmlFor="to">Jusqu au</Label>
                    <Input
                        id="to"
                        name="to"
                        type="date"
                        defaultValue={filters.to ?? ''}
                    />
                </div>

                <Button type="submit" variant="secondary">
                    Filtrer
                </Button>

                {hasFilters && (
                    <Button variant="ghost" asChild>
                        <Link href={index()}>
                            <X />
                            Effacer
                        </Link>
                    </Button>
                )}
            </Form>

            {products.data.length === 0 ? (
                <div className="rounded-xl border border-dashed border-border py-20 text-center">
                    <p className="font-medium">Aucun produit</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                        {hasFilters
                            ? 'Aucun produit ne correspond à ces filtres.'
                            : 'Ajoutez votre première référence pour suivre votre stock.'}
                    </p>
                </div>
            ) : (
                <div className="overflow-x-auto rounded-xl border border-border bg-card">
                    <table className="w-full text-sm">
                        <thead className="border-b border-border text-left text-muted-foreground">
                            <tr>
                                <th className="px-4 py-3 font-medium">
                                    Produit
                                </th>
                                <th className="px-4 py-3 font-medium">État</th>
                                <th className="px-4 py-3 text-right font-medium">
                                    Quantité
                                </th>
                                <th className="px-4 py-3 text-right font-medium">
                                    Achat
                                </th>
                                <th className="px-4 py-3 text-right font-medium">
                                    Vente
                                </th>
                                <th className="px-4 py-3 text-right font-medium">
                                    Valeur
                                </th>
                                <th className="px-4 py-3 text-right font-medium">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {products.data.map((product) => (
                                <tr key={product.id}>
                                    <td className="px-4 py-3">
                                        <p className="font-medium">
                                            {product.name}
                                        </p>
                                        <p className="text-xs text-muted-foreground">
                                            Entré le {product.entered_on}
                                        </p>
                                    </td>
                                    <td className="px-4 py-3">
                                        <StockBadge
                                            quantity={product.quantity}
                                        />
                                    </td>
                                    <td className="px-4 py-3 text-right tabular-nums">
                                        {product.quantity}
                                    </td>
                                    <td className="px-4 py-3 text-right tabular-nums">
                                        {formatCents(
                                            product.purchase_price_cents,
                                        )}
                                    </td>
                                    <td className="px-4 py-3 text-right tabular-nums">
                                        {formatCents(
                                            product.selling_price_cents,
                                        )}
                                    </td>
                                    <td className="px-4 py-3 text-right font-medium tabular-nums">
                                        {formatCents(
                                            product.quantity *
                                                product.purchase_price_cents,
                                        )}
                                    </td>
                                    <td className="px-4 py-3">
                                        <div className="flex justify-end gap-2">
                                            <Button
                                                size="icon"
                                                variant="secondary"
                                                aria-label={`Modifier ${product.name}`}
                                                onClick={() =>
                                                    setFormTarget({
                                                        kind: 'edit',
                                                        product,
                                                    })
                                                }
                                            >
                                                <Pencil />
                                            </Button>
                                            <Button
                                                size="icon"
                                                variant="destructive"
                                                aria-label={`Retirer ${product.name}`}
                                                onClick={() =>
                                                    setToDelete(product)
                                                }
                                            >
                                                <Trash2 />
                                            </Button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {products.meta.last_page > 1 && (
                <nav className="flex items-center justify-between gap-4">
                    <Button
                        variant="outline"
                        disabled={products.links.previous === null}
                        asChild={products.links.previous !== null}
                    >
                        {products.links.previous === null ? (
                            <span>Précédent</span>
                        ) : (
                            <Link href={products.links.previous} preserveScroll>
                                Précédent
                            </Link>
                        )}
                    </Button>

                    <span className="text-sm text-muted-foreground">
                        Page {products.meta.current_page} sur{' '}
                        {products.meta.last_page}
                    </span>

                    <Button
                        variant="outline"
                        disabled={products.links.next === null}
                        asChild={products.links.next !== null}
                    >
                        {products.links.next === null ? (
                            <span>Suivant</span>
                        ) : (
                            <Link href={products.links.next} preserveScroll>
                                Suivant
                            </Link>
                        )}
                    </Button>
                </nav>
            )}

            <Dialog
                open={toDelete !== null}
                onOpenChange={(open) => !open && setToDelete(null)}
            >
                <DialogContent className="sm:max-w-md">
                    <DialogTitle>
                        Êtes-vous sûr de vouloir retirer {toDelete?.name} de l
                        inventaire ?
                    </DialogTitle>
                    <DialogDescription>
                        Cette action est définitive.
                    </DialogDescription>
                    <DialogFooter className="mt-4 gap-2 sm:justify-start">
                        <Button
                            variant="destructive"
                            onClick={() => {
                                if (toDelete) {
                                    router.delete(destroy(toDelete.id).url, {
                                        preserveScroll: true,
                                        onFinish: () => setToDelete(null),
                                    });
                                }
                            }}
                        >
                            Oui, retirer
                        </Button>
                        <Button
                            variant="outline"
                            onClick={() => setToDelete(null)}
                        >
                            Non, annuler
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            <ProductDialog
                target={formTarget}
                onClose={() => setFormTarget(null)}
            />
        </PageShell>
    );
}
