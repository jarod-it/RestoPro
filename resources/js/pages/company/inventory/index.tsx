import { Head } from '@inertiajs/react';
import InventoryScreen from '@/components/screens/company/inventory/inventory-screen';
import { index } from '@/routes/company/inventory';
import type { InventoryFilters, ProductsPage, ProductTotals } from '@/types';

type Props = {
    products: ProductsPage;
    totals: ProductTotals;
    filters: InventoryFilters;
};

export default function InventoryIndex(props: Props) {
    return (
        <>
            <Head title="Inventaire" />
            <InventoryScreen {...props} />
        </>
    );
}

InventoryIndex.layout = {
    breadcrumbs: [{ title: 'Inventaire', href: index() }],
};
