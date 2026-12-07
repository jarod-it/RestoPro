import { Form, Link } from '@inertiajs/react';
import { ArrowLeft, Check } from 'lucide-react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import PageShell from '@/components/ui/content/page-shell';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { centsToInput } from '@/lib/money';
import { index, store, update } from '@/routes/company/inventory';
import type { Product } from '@/types';

export default function ProductForm({ product }: { product: Product | null }) {
    const isEditing = product !== null;
    const action = isEditing ? update.form(product.id) : store.form();

    return (
        <PageShell width="form">
            <Button variant="ghost" size="sm" asChild>
                <Link href={index()}>
                    <ArrowLeft />
                    Retour à l inventaire
                </Link>
            </Button>

            <Form {...action} className="mt-4">
                {({ processing, errors }) => (
                    <Card>
                        <CardHeader>
                            <CardTitle>
                                {isEditing
                                    ? 'Modifier le produit'
                                    : 'Ajouter un produit'}
                            </CardTitle>
                            <CardDescription>
                                Les prix sont en dollars. Ils sont stockés en
                                centimes pour éviter toute dérive de calcul.
                            </CardDescription>
                        </CardHeader>

                        <CardContent className="grid gap-6">
                            <div className="grid gap-2">
                                <Label htmlFor="name">Nom du produit *</Label>
                                <Input
                                    id="name"
                                    name="name"
                                    required
                                    autoFocus
                                    defaultValue={product?.name ?? ''}
                                    placeholder="Huile d olive"
                                />
                                <InputError message={errors.name} />
                            </div>

                            <div className="grid gap-6 sm:grid-cols-3">
                                <div className="grid gap-2">
                                    <Label htmlFor="quantity">Quantité *</Label>
                                    <Input
                                        id="quantity"
                                        name="quantity"
                                        type="number"
                                        min="0"
                                        required
                                        defaultValue={product?.quantity ?? 0}
                                    />
                                    <InputError message={errors.quantity} />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="purchase_price">
                                        Prix d achat *
                                    </Label>
                                    <Input
                                        id="purchase_price"
                                        name="purchase_price"
                                        type="number"
                                        step="0.01"
                                        min="0"
                                        required
                                        defaultValue={
                                            product
                                                ? centsToInput(
                                                      product.purchase_price_cents,
                                                  )
                                                : ''
                                        }
                                        placeholder="12.50"
                                    />
                                    <InputError
                                        message={errors.purchase_price}
                                    />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="selling_price">
                                        Prix de vente *
                                    </Label>
                                    <Input
                                        id="selling_price"
                                        name="selling_price"
                                        type="number"
                                        step="0.01"
                                        min="0"
                                        required
                                        defaultValue={
                                            product
                                                ? centsToInput(
                                                      product.selling_price_cents,
                                                  )
                                                : ''
                                        }
                                        placeholder="24.00"
                                    />
                                    <InputError
                                        message={errors.selling_price}
                                    />
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-3 border-t border-border pt-6">
                                <Button type="submit" disabled={processing}>
                                    {processing ? <Spinner /> : <Check />}
                                    {isEditing
                                        ? 'Enregistrer'
                                        : 'Ajouter au stock'}
                                </Button>
                                <Button variant="outline" asChild>
                                    <Link href={index()}>Annuler</Link>
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                )}
            </Form>
        </PageShell>
    );
}
