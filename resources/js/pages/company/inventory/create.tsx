import { Head } from '@inertiajs/react';
import ProductForm from '@/components/screens/company/inventory/product-form';
import { create, index } from '@/routes/company/inventory';

export default function InventoryCreate() {
    return (
        <>
            <Head title="Ajouter un produit" />
            <ProductForm product={null} />
        </>
    );
}

InventoryCreate.layout = {
    breadcrumbs: [
        { title: 'Inventaire', href: index() },
        { title: 'Ajouter un produit', href: create() },
    ],
};
