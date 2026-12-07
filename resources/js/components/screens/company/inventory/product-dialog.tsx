import { Form } from '@inertiajs/react';
import { Check } from 'lucide-react';
import InputError from '@/components/input-error';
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
import { Spinner } from '@/components/ui/spinner';
import { centsToInput } from '@/lib/money';
import { store, update } from '@/routes/company/inventory';
import type { Product } from '@/types';

export type ProductTarget =
    | { kind: 'create' }
    | { kind: 'edit'; product: Product };

type Props = {
    target: ProductTarget | null;
    onClose: () => void;
};

/**
 * Add or change a line of the inventory without leaving the table.
 */
export default function ProductDialog({ target, onClose }: Props) {
    const product = target?.kind === 'edit' ? target.product : null;

    return (
        <Dialog
            open={target !== null}
            onOpenChange={(open) => !open && onClose()}
        >
            <DialogContent className="sm:max-w-lg">
                <DialogTitle>
                    {product === null
                        ? 'Ajouter un produit'
                        : `Modifier ${product.name}`}
                </DialogTitle>
                <DialogDescription>
                    Les prix sont en dollars. Ils sont stockés en centimes pour
                    éviter toute dérive de calcul.
                </DialogDescription>

                <Form
                    key={product?.id ?? 'create'}
                    {...(product === null
                        ? store.form()
                        : update.form(product.id))}
                    options={{ preserveScroll: true }}
                    onSuccess={onClose}
                    className="mt-2 grid gap-5"
                >
                    {({ processing, errors }) => (
                        <>
                            <div className="grid gap-2">
                                <Label htmlFor="product-name">
                                    Nom du produit *
                                </Label>
                                <Input
                                    id="product-name"
                                    name="name"
                                    required
                                    autoFocus
                                    defaultValue={product?.name ?? ''}
                                    placeholder="Huile d olive"
                                />
                                <InputError message={errors.name} />
                            </div>

                            <div className="grid gap-5 sm:grid-cols-3">
                                <div className="grid gap-2">
                                    <Label htmlFor="product-quantity">
                                        Quantité *
                                    </Label>
                                    <Input
                                        id="product-quantity"
                                        name="quantity"
                                        type="number"
                                        min="0"
                                        required
                                        defaultValue={product?.quantity ?? 0}
                                    />
                                    <InputError message={errors.quantity} />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="product-purchase">
                                        Achat *
                                    </Label>
                                    <Input
                                        id="product-purchase"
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
                                    <Label htmlFor="product-selling">
                                        Vente *
                                    </Label>
                                    <Input
                                        id="product-selling"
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

                            <DialogFooter className="gap-2 sm:justify-start">
                                <Button type="submit" disabled={processing}>
                                    {processing ? <Spinner /> : <Check />}
                                    {product === null
                                        ? 'Ajouter au stock'
                                        : 'Enregistrer'}
                                </Button>
                                <Button
                                    type="button"
                                    variant="secondary"
                                    onClick={onClose}
                                    disabled={processing}
                                >
                                    Annuler
                                </Button>
                            </DialogFooter>
                        </>
                    )}
                </Form>
            </DialogContent>
        </Dialog>
    );
}
