import { Head } from '@inertiajs/react';
import OffersIndexScreen from '@/components/screens/company/offers/offers-index-screen';
import { index } from '@/routes/company/offers';
import type { CompanyOffer, ContractTypeOption } from '@/types';

type Props = {
    offers: CompanyOffer[];
    types: ContractTypeOption[];
};

export default function CompanyOffersIndex(props: Props) {
    return (
        <>
            <Head title="Mes offres" />
            <OffersIndexScreen {...props} />
        </>
    );
}

CompanyOffersIndex.layout = {
    breadcrumbs: [{ title: 'Mes offres', href: index() }],
};
