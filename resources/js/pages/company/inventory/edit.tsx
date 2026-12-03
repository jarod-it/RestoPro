import { Head } from '@inertiajs/react';
import ProductForm from '@/components/screens/company/inventory/product-form';
import { index } from '@/routes/company/inventory';
import type { Product } from '@/types';

export default function InventoryEdit({ product }: { product: Product }) {
    return (
        <>
            <Head title={`Modifier: ${product.name}`} />
            <ProductForm product={product} />
        </>
    );
}

InventoryEdit.layout = {
    breadcrumbs: [
        { title: 'Inventaire', href: index() },
        { title: 'Modifier le produit', href: index() },
    ],
};
