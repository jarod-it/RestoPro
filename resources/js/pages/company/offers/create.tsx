import { Head } from '@inertiajs/react';
import OfferForm from '@/components/screens/company/offers/offer-form';
import { create, index } from '@/routes/company/offers';
import type { ContractTypeOption } from '@/types';

export default function CreateOffer({
    types,
}: {
    types: ContractTypeOption[];
}) {
    return (
        <>
            <Head title="Nouvelle offre" />
            <OfferForm offer={null} types={types} />
        </>
    );
}

CreateOffer.layout = {
    breadcrumbs: [
        { title: 'Mes offres', href: index() },
        { title: 'Nouvelle offre', href: create() },
    ],
};
