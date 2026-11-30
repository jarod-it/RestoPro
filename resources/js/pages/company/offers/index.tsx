import { Head } from '@inertiajs/react';
import OffersIndexScreen from '@/components/screens/company/offers/offers-index-screen';
import { index } from '@/routes/company/offers';
import type { CompanyOffer } from '@/types';

export default function CompanyOffersIndex({
    offers,
}: {
    offers: CompanyOffer[];
}) {
    return (
        <>
            <Head title="Mes offres" />
            <OffersIndexScreen offers={offers} />
        </>
    );
}

CompanyOffersIndex.layout = {
    breadcrumbs: [{ title: 'Mes offres', href: index() }],
};
